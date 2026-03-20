import pandas as pd
import os
import shutil

# --- Configuration ---

# 1. Path to your metadata CSV file
CSV_FILE = 'HAM10000_metadata.csv'

# 2. A dictionary mapping the original image folder paths.
#    The script will look for images in both of these folders.
IMAGE_FOLDERS = {
    'part1': 'HAM10000_images_part_1',
    'part2': 'HAM10000_images_part_2'
}

# 3. The name of the new folder where the sorted data will go.
OUTPUT_DIR = 'dataset'

# 4. A dictionary to map the CSV's 'dx' (disease code) to a
#    human-readable folder name. This is what our 7 classes will be.
CLASS_MAPPING = {
    'akiec': 'Actinic Keratoses',
    'bcc': 'Basal Cell Carcinoma',
    'bkl': 'Benign Keratosis',
    'df': 'Dermatofibroma',
    'mel': 'Melanoma',
    'nv': 'Benign Nevus',
    'vasc': 'Vascular Lesion'
}

# --- End of Configuration ---


def create_sorted_dataset():
    """
    Reads the CSV, finds all images, and copies them into a new
    directory structure sorted by their disease class.
    """
    
    print(f"Loading metadata from {CSV_FILE}...")
    try:
        df = pd.read_csv(CSV_FILE)
    except FileNotFoundError:
        print(f"Error: Could not find {CSV_FILE}.")
        print("Please make sure the file is in the same directory as the script.")
        return

    # Build a complete lookup dictionary (map) of all images.
    # This is much faster than searching folders for every image.
    image_path_map = {}
    print("Building image path map...")
    for part_name, folder_path in IMAGE_FOLDERS.items():
        if not os.path.isdir(folder_path):
            print(f"Warning: Folder not found, skipping: {folder_path}")
            continue
            
        print(f"Scanning {folder_path}...")
        for img_filename in os.listdir(folder_path):
            if img_filename.endswith('.jpg'):
                # Get the image ID (e.g., 'ISIC_0024306')
                image_id = img_filename.split('.')[0]
                image_path_map[image_id] = os.path.join(folder_path, img_filename)
    
    print(f"Found {len(image_path_map)} total images in source folders.")

    # Create the main output directory
    if os.path.exists(OUTPUT_DIR):
        print(f"Warning: Output directory '{OUTPUT_DIR}' already exists. It will be overwritten.")
        shutil.rmtree(OUTPUT_DIR)
    
    print(f"Creating new output directory: {OUTPUT_DIR}")
    os.makedirs(OUTPUT_DIR)

    # Create the 7 class sub-directories
    for class_name in CLASS_MAPPING.values():
        class_path = os.path.join(OUTPUT_DIR, class_name)
        os.makedirs(class_path)
        
    print(f"Created {len(CLASS_MAPPING)} class subfolders in {OUTPUT_DIR}.")

    # --- Start sorting ---
    print("Sorting images... This may take a few minutes.")
    copied_count = 0
    skipped_count = 0

    for index, row in df.iterrows():
        image_id = row['image_id']
        disease_code = row['dx']
        
        # Get the destination folder name (e.g., 'Melanoma')
        dest_class_folder = CLASS_MAPPING.get(disease_code)
        
        if not dest_class_folder:
            print(f"Warning: Unknown disease code '{disease_code}' for image {image_id}. Skipping.")
            continue
            
        # Find the source image path from our map
        src_image_path = image_path_map.get(image_id)
        
        if src_image_path:
            # Define the full destination path
            dest_image_path = os.path.join(OUTPUT_DIR, dest_class_folder, f"{image_id}.jpg")
            
            # Copy the file
            shutil.copyfile(src_image_path, dest_image_path)
            copied_count += 1
        else:
            print(f"Warning: Image {image_id} (class {dest_class_folder}) not found in source folders. Skipping.")
            skipped_count += 1
            
        # Print progress
        if (index + 1) % 1000 == 0:
            print(f"Processed {index + 1}/{len(df)} images...")

    print("\n--- ✅ Sorting Complete! ---")
    print(f"Successfully copied {copied_count} images.")
    print(f"Skipped {skipped_count} images (metadata entries without a matching image file).")
    print(f"Your sorted 'dataset/' folder is now ready for training.")


if __name__ == "__main__":
    create_sorted_dataset()