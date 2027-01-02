#!/bin/zsh
# usage: ./crop600.sh [folder]
setopt extended_glob

cd "${1:-.}" || exit 1
files=( (#i)*.(jpg|jpeg|png|tif|tiff|webp|heic)(N) )
(( $#files )) || { echo "No images found"; exit 1; }

mkdir -p cropped
magick mogrify -path cropped -gravity North -crop x520+0+0 +repage $files
echo "Done: $#files images in $PWD/cropped"