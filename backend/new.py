import os

def explore_directory_structure(root_path):
    """
    Recursively explore and print all directories and files in a given root path.
    
    Args:
        root_path (str): The path to the root directory to explore
    """
    
    # Check if the provided path exists
    if not os.path.exists(root_path):
        print(f"Error: The path '{root_path}' does not exist.")
        return
    
    # Check if the provided path is a directory
    if not os.path.isdir(root_path):
        print(f"Error: '{root_path}' is not a directory.")
        return
    
    print(f"\nExploring directory structure for: {root_path}")
    print("=" * 60)
    
    # Walk through the directory tree
    for dirpath, dirnames, filenames in os.walk(root_path):
        # Calculate indentation based on directory depth
        level = dirpath.replace(root_path, '').count(os.sep)
        indent = ' ' * 4 * level
        
        # Print current directory
        dir_name = os.path.basename(dirpath) if dirpath != root_path else root_path
        print(f"{indent}[DIR] {dir_name}/")
        
        # Print subdirectories
        sub_indent = ' ' * 4 * (level + 1)
        for dirname in sorted(dirnames):
            print(f"{sub_indent}[DIR] {dirname}/")
        
        # Print files in current directory
        for filename in sorted(filenames):
            print(f"{sub_indent}[FILE] {filename}")

def get_directory_summary(root_path):
    """
    Get a summary count of directories and files.
    
    Args:
        root_path (str): The path to the root directory to explore
    
    Returns:
        dict: Dictionary containing counts of directories and files
    """
    dir_count = 0
    file_count = 0
    
    for dirpath, dirnames, filenames in os.walk(root_path):
        dir_count += len(dirnames)
        file_count += len(filenames)
    
    return {
        'total_directories': dir_count,
        'total_files': file_count,
        'root_directory': root_path
    }

def list_all_items_flat(root_path):
    """
    List all directories and files in a flat structure with full paths.
    
    Args:
        root_path (str): The path to the root directory to explore
    """
    print(f"\nComplete list of all items in: {root_path}")
    print("=" * 60)
    
    all_items = []
    
    for dirpath, dirnames, filenames in os.walk(root_path):
        # Add directories
        for dirname in dirnames:
            full_path = os.path.join(dirpath, dirname)
            all_items.append(('DIR', full_path))
        
        # Add files
        for filename in filenames:
            full_path = os.path.join(dirpath, filename)
            all_items.append(('FILE', full_path))
    
    # Sort items alphabetically
    all_items.sort(key=lambda x: x[1])
    
    # Print all items
    for item_type, item_path in all_items:
        print(f"[{item_type}] {item_path}")
    
    return all_items

# Example usage and demonstration
if __name__ == "__main__":
    print("PYTHON DIRECTORY EXPLORER - PROFESSOR'S DEMONSTRATION")
    print("=" * 60)
    
    # Method 1: Specify the directory path directly
    target_directory = "."  # Current directory
    # For a specific directory, use: target_directory = "/path/to/your/folder"
    
    print("\n1. Hierarchical Directory Structure:")
    explore_directory_structure(target_directory)
    
    print("\n2. Directory Summary:")
    summary = get_directory_summary(target_directory)
    for key, value in summary.items():
        print(f"   {key}: {value}")
    
    print("\n3. Flat List of All Items:")
    all_items = list_all_items_flat(target_directory)
    print(f"   Total items found: {len(all_items)}")
    
    # Additional functionality: Search for specific file types
    print("\n4. Finding Specific File Types (Example: Python files):")
    python_files = []
    for dirpath, dirnames, filenames in os.walk(target_directory):
        for filename in filenames:
            if filename.endswith('.py'):
                python_files.append(os.path.join(dirpath, filename))
    
    if python_files:
        print("   Found Python files:")
        for file in sorted(python_files):
            print(f"   - {file}")
    else:
        print("   No Python files found.")