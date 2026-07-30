This folder is where your real photos/video thumbnails go.

The gallery section in index.html currently uses styled placeholder
tiles (soft gradient + heart icon) so the site works perfectly with
zero images. When you have real photos:

1. Drop your image files in here, e.g.:
   images/photo1.jpg
   images/photo2.jpg
   images/gallery-01.jpg

2. Open index.html, find the section commented:
   <!-- GALLERY GRID START -->

3. Each placeholder tile looks like this:

   <div class="gallery-item placeholder">
     <!-- Swap this whole <div> for the <img> line below when you have a real photo -->
     <!-- <img src="images/photo1.jpg" alt="Describe this photo"> -->
     <span class="placeholder-icon">&#10084;</span>
   </div>

4. Delete the placeholder <div>...</div> and uncomment the <img> line
   (remove the <!-- and --> around it). That's it.

Recommended image size: 800x800px (square) or 800x1000px (portrait),
compressed as .jpg for fast loading.
