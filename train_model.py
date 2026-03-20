import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
from tensorflow.keras.models import Sequential
import matplotlib.pyplot as plt
import numpy as np
import os

# --- 1. Configuration & Parameters ---

# Set the path to your main data folder
DATA_DIR = 'dataset/'

# Set model parameters
IMAGE_SIZE = (224, 224)  # MobileNetV2 prefers 224x224
BATCH_SIZE = 32
N_CLASSES = 7  # We have 7 classes from HAM10000
EPOCHS = 20    # Number of times to train on the whole dataset

# --- 2. Load and Split the Data ---
# We will create a robust 3-way split: Train (64%), Validation (16%), Test (20%)

print("Loading and splitting data...")

# First, load 80% of data as the 'train_val' set (for training and validation)
train_val_ds = tf.keras.utils.image_dataset_from_directory(
    DATA_DIR,
    validation_split=0.2,  # Reserve 20% for the test set
    subset="training",
    seed=1337,
    image_size=IMAGE_SIZE,
    batch_size=BATCH_SIZE,
)

# Load the remaining 20% as the 'test' set
test_ds = tf.keras.utils.image_dataset_from_directory(
    DATA_DIR,
    validation_split=0.2,
    subset="validation",
    seed=1337,
    image_size=IMAGE_SIZE,
    batch_size=BATCH_SIZE,
)

# Get the class names (will be ['Actinic Keratoses', 'Basal Cell Carcinoma', ...])
class_names = train_val_ds.class_names
print(f"Found {len(class_names)} classes: {class_names}")

# Get the total number of batches as a regular Python number
total_batches = tf.data.experimental.cardinality(train_val_ds).numpy()

# Now, do the math with regular Python numbers
val_batches = int(total_batches * 0.2)


val_ds = train_val_ds.take(val_batches)
train_ds = train_val_ds.skip(val_batches)

print(f"Using {tf.data.experimental.cardinality(train_ds)} batches for training.")
print(f"Using {tf.data.experimental.cardinality(val_ds)} batches for validation.")
print(f"Using {tf.data.experimental.cardinality(test_ds)} batches for testing.")

# DEFINE THE FUNCTION HERE, FIRST!
def preprocess(images, labels):
    """Applies the MobileNetV2 preprocessing to a batch of images."""
    return tf.keras.applications.mobilenet_v2.preprocess_input(images), labels

# --- 3. Optimize Data Pipeline ---
# Use caching and prefetching for performance
AUTOTUNE = tf.data.AUTOTUNE

train_ds = train_ds.map(preprocess).cache().prefetch(buffer_size=AUTOTUNE)
val_ds = val_ds.map(preprocess).cache().prefetch(buffer_size=AUTOTUNE)
test_ds = test_ds.map(preprocess).cache().prefetch(buffer_size=AUTOTUNE)

# --- 4. Data Augmentation ---
# Create a layer to randomly flip, rotate, and zoom images
data_augmentation = Sequential(
    [
        layers.RandomFlip("horizontal_and_vertical"),
        layers.RandomRotation(0.2),
        layers.RandomZoom(0.2),
    ],
    name="data_augmentation",
)

# --- 5. Build the Transfer Learning Model ---

# ADD THIS NEW FUNCTION
def preprocess(images, labels):
    """Applies the MobileNetV2 preprocessing to a batch of images."""
    return tf.keras.applications.mobilenet_v2.preprocess_input(images), labels


# --- 5. Build the Transfer Learning Model ---
print("Building model...")

# Load MobileNetV2 as the base, pre-trained on ImageNet
# We use `include_top=False` to remove the final classifier layer
base_model = tf.keras.applications.MobileNetV2(
    input_shape=IMAGE_SIZE + (3,),
    include_top=False,
    weights='imagenet'
)

# Freeze the base model so we only train our new layers
base_model.trainable = False

# Create our new model on top
inputs = keras.Input(shape=IMAGE_SIZE + (3,))

# Apply data augmentation
x = data_augmentation(inputs)

# Run the base model
x = base_model(x, training=False)  # `training=False` keeps it in inference mode

# Add our custom classifier "head"
x = layers.GlobalAveragePooling2D()(x)  # Flattens the output
x = layers.Dropout(0.3)(x)  # Dropout for regularization
outputs = layers.Dense(N_CLASSES, activation='softmax')(x)  # Final 7-class output

model = keras.Model(inputs, outputs)

# --- 6. Compile the Model ---
# We use 'sparse_categorical_crossentropy' because our labels are integers (0, 1, 2...)
# not one-hot vectors.
model.compile(
    optimizer=keras.optimizers.Adam(learning_rate=0.001),
    loss='sparse_categorical_crossentropy',
    metrics=['accuracy']
)

model.summary()

# --- 7. Train the Model ---
print("Starting model training...")

# Add EarlyStopping to prevent overfitting
# It will stop if 'val_loss' doesn't improve for 5 epochs
# and will restore the weights from the best-performing epoch.
early_stopping = tf.keras.callbacks.EarlyStopping(
    monitor='val_loss',
    patience=5,
    restore_best_weights=True
)

history = model.fit(
    train_ds,
    epochs=EPOCHS,
    validation_data=val_ds,
    callbacks=[early_stopping]
)

print("Training finished.")

# --- 8. Evaluate the Model ---
print("Evaluating model on the held-out test set...")

# Evaluate the model on the test data we've never used for training
test_loss, test_accuracy = model.evaluate(test_ds)
print(f"Test Accuracy: {test_accuracy * 100:.2f}%")
print(f"Test Loss: {test_loss:.4f}")

# --- 9. Plot Training History ---
acc = history.history['accuracy']
val_acc = history.history['val_accuracy']
loss = history.history['loss']
val_loss = history.history['val_loss']
epochs_range = range(len(acc))

plt.figure(figsize=(12, 6))
plt.subplot(1, 2, 1)
plt.plot(epochs_range, acc, label='Training Accuracy')
plt.plot(epochs_range, val_acc, label='Validation Accuracy')
plt.legend(loc='lower right')
plt.title('Training and Validation Accuracy')

plt.subplot(1, 2, 2)
plt.plot(epochs_range, loss, label='Training Loss')
plt.plot(epochs_range, val_loss, label='Validation Loss')
plt.legend(loc='upper right')
plt.title('Training and Validation Loss')
plt.savefig('training_history.png')
print("Saved training history plot to 'training_history.png'")

# 

# --- 10. Save the Final Model ---
# The EarlyStopping callback already restored the best weights.
# Now we save this "best" model in the HDF5 format.
model.save('model.h5')

print("\n--- 🚀 SUCCESS! ---")
print("The best trained model has been saved as 'model.h5'")
print("You can now move this 'model.h5' file to your FastAPI backend directory.")