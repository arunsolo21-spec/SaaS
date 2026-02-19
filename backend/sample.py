import os
import sys
import mimetypes
from pathlib import Path
import warnings

# Ignore warnings about unknown file types
warnings.filterwarnings('ignore')

def combine_files_to_txt(source_folder, output_file="combined_code.txt", 
                         include_extensions=None, exclude_extensions=None,
                         max_file_size_mb=10, skip_binary=True):
    """
    Combine all files from a folder into a single text file with file paths as headers.
    
    Args:
        source_folder (str): Path to the folder containing files to combine
        output_file (str): Name of the output text file
        include_extensions (list): Only include files with these extensions (e.g., ['.py', '.txt'])
        exclude_extensions (list): Exclude files with these extensions (e.g., ['.exe', '.dll'])
        max_file_size_mb (int): Maximum file size in MB to process
        skip_binary (bool): Skip binary files automatically detected
    """
    
    # Convert to Path objects for better handling
    source_path = Path(source_folder)
    output_path = Path(output_file)
    
    # Check if source folder exists
    if not source_path.exists():
        print(f"Error: Folder '{source_folder}' does not exist!")
        return False
    
    if not source_path.is_dir():
        print(f"Error: '{source_folder}' is not a directory!")
        return False
    
    # Set default extensions
    if include_extensions is None:
        include_extensions = []
    if exclude_extensions is None:
        exclude_extensions = ['.exe', '.dll', '.so', '.dylib', '.bin', '.pyc', '__pycache__']
    
    try:
        # Get all files in the folder
        all_files = []
        for root, dirs, files in os.walk(source_path):
            # Skip __pycache__ and other cache directories
            dirs[:] = [d for d in dirs if d not in ['__pycache__', '.git', '.venv', 'venv', 'node_modules']]
            
            for file in files:
                full_path = Path(root) / file
                all_files.append(full_path)
        
        if not all_files:
            print(f"No files found in '{source_folder}'")
            return False
        
        print(f"Found {len(all_files)} files in '{source_folder}'")
        print("Filtering and processing files...")
        
        # Filter files
        filtered_files = []
        for file_path in all_files:
            # Skip if in exclude_extensions
            if file_path.suffix.lower() in [ext.lower() for ext in exclude_extensions]:
                print(f"  Skipping excluded extension: {file_path.relative_to(source_path)}")
                continue
            
            # Filter by include_extensions if specified
            if include_extensions and file_path.suffix.lower() not in [ext.lower() for ext in include_extensions]:
                continue
            
            # Check file size
            try:
                file_size = file_path.stat().st_size
                if file_size > max_file_size_mb * 1024 * 1024:
                    print(f"  Skipping large file ({file_size/(1024*1024):.2f} MB): {file_path.relative_to(source_path)}")
                    continue
            except OSError:
                continue  # Skip files we can't stat
            
            filtered_files.append(file_path)
        
        print(f"Processing {len(filtered_files)} files after filtering")
        
        # Write to output file
        processed_count = 0
        skipped_count = 0
        error_count = 0
        
        with open(output_path, 'w', encoding='utf-8') as outfile:
            for file_path in filtered_files:
                relative_path = file_path.relative_to(source_path)
                
                try:
                    # Try to detect if it's a binary file
                    if skip_binary:
                        try:
                            with open(file_path, 'rb') as test_file:
                                chunk = test_file.read(1024)
                                # Check for null bytes and high percentage of non-text characters
                                if b'\x00' in chunk:
                                    print(f"  Skipping binary file (null bytes): {relative_path}")
                                    skipped_count += 1
                                    continue
                        except Exception:
                            pass
                    
                    # Add header with file path
                    outfile.write(f"\n{'='*80}\n")
                    outfile.write(f"FILE: {relative_path}\n")
                    outfile.write(f"FULL PATH: {file_path}\n")
                    outfile.write(f"{'='*80}\n\n")
                    
                    # Try multiple encodings
                    content = None
                    encodings_to_try = ['utf-8', 'latin-1', 'cp1252', 'iso-8859-1', 'utf-16', 'utf-16-le']
                    
                    for encoding in encodings_to_try:
                        try:
                            with open(file_path, 'r', encoding=encoding, errors='strict') as infile:
                                content = infile.read()
                            # If we get here, reading succeeded
                            if encoding != 'utf-8':
                                print(f"  Read {relative_path} with {encoding} encoding")
                            break
                        except UnicodeDecodeError:
                            continue
                        except Exception:
                            break
                    
                    if content is None:
                        # If all text encodings fail, try to read as binary and indicate it's binary
                        try:
                            with open(file_path, 'rb') as infile:
                                binary_data = infile.read(2048)  # Read only first 2KB for preview
                            outfile.write(f"[BINARY FILE - First 2048 bytes in hex]\n")
                            outfile.write(binary_data.hex()[:500] + "...\n")
                            print(f"  Processed as binary: {relative_path}")
                        except Exception as e:
                            outfile.write(f"[Could not read file: {str(e)}]\n")
                            print(f"  Warning: Could not read {relative_path} - {str(e)}")
                            error_count += 1
                    else:
                        outfile.write(content)
                        if not content.endswith('\n'):
                            outfile.write("\n")
                        processed_count += 1
                    
                    print(f"  Processed: {relative_path}")
                    
                except Exception as e:
                    error_msg = f"[Error processing file: {str(e)}]"
                    outfile.write(f"\n{'='*80}\n")
                    outfile.write(f"FILE: {relative_path} - ERROR\n")
                    outfile.write(f"{'='*80}\n\n")
                    outfile.write(error_msg + "\n")
                    print(f"  Error: {relative_path} - {str(e)}")
                    error_count += 1
        
        # Summary
        print(f"\n{'='*60}")
        print("SUMMARY")
        print(f"{'='*60}")
        print(f"Total files found: {len(all_files)}")
        print(f"Files processed: {processed_count}")
        print(f"Files skipped: {skipped_count}")
        print(f"Files with errors: {error_count}")
        print(f"Output file: {output_path.absolute()}")
        print(f"File size: {output_path.stat().st_size / 1024:.2f} KB")
        
        return True
        
    except Exception as e:
        print(f"Error: {str(e)}")
        import traceback
        traceback.print_exc()
        return False

def main():
    """Main execution with command line argument support"""
    
    # Default values
    source_folder = r"C:\Users\arun0\Videos\SaaS\backend"
    output_filename = "combined_code.txt"
    
    # Check for command line arguments
    if len(sys.argv) > 1:
        source_folder = sys.argv[1]
    
    if len(sys.argv) > 2:
        output_filename = sys.argv[2]
    
    print(f"Source folder: {source_folder}")
    print(f"Output file: {output_filename}")
    print(f"{'='*60}")
    
    # Configure options
    include_extensions = None  # Set to ['.py', '.txt', '.md', '.json'] to only include these
    exclude_extensions = ['.exe', '.dll', '.so', '.dylib', '.bin', '.pyc', '.pyo', '.pyd']
    
    # Run the combination
    success = combine_files_to_txt(
        source_folder=source_folder,
        output_file=output_filename,
        include_extensions=include_extensions,
        exclude_extensions=exclude_extensions,
        max_file_size_mb=5,  # Skip files larger than 5MB
        skip_binary=True
    )
    
    if success:
        output_path = Path(output_filename)
        if output_path.exists():
            print(f"\nSuccess! File created at: {output_path.absolute()}")
            
            # Ask if user wants to see a preview
            response = input("\nShow first 10 lines of output? (y/n): ").lower()
            if response == 'y':
                try:
                    with open(output_path, 'r', encoding='utf-8') as f:
                        lines = [next(f) for _ in range(10)]
                    print("\nFirst 10 lines of output:")
                    print("=" * 60)
                    for line in lines:
                        print(line.rstrip())
                except Exception as e:
                    print(f"Could not read output file: {e}")
    else:
        sys.exit(1)

if __name__ == "__main__":
    main()