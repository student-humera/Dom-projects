        // 1. DOM SELECTION
        const titleInput = document.getElementById("title-input");
        const urlInput = document.getElementById("url-input");
        const categorySelect = document.getElementById("category-select");
        const addBtn = document.getElementById("add-btn");
        const bookmarkList = document.getElementById("bookmark-list");
        const emptyMsg = document.getElementById("empty-msg");
        const filterBtns = document.querySelectorAll(".filter-btn");

        let bookmarks = [];
        let currentFilter = "All";

        // 2. VALIDATE URL
        function isValidUrl(url) {
            try {
                new URL(url);
                return true;
            } catch (e) {
                return false;
            }
        }

        // 3. ADD BOOKMARK LOGIC
        function addBookmark() {
            const title = titleInput.value.trim();
            const url = urlInput.value.trim();
            const category = categorySelect.value;

            if (title === "" || url === "") {
                alert("Please fill in both title and URL");
                return;
            }

            if (!isValidUrl(url)) {
                alert("Please enter a valid URL like https://example.com");
                return;
            }

            const bookmark = {
                id: Date.now(),
                title: title,
                url: url,
                category: category
            };

            bookmarks.push(bookmark);
            
            // Clear inputs
            titleInput.value = "";
            urlInput.value = "";
            categorySelect.value = "Work";
            
            renderBookmarks();
        }

        // 4. DELETE BOOKMARK LOGIC
        function deleteBookmark(id) {
            bookmarks = bookmarks.filter(bookmark => bookmark.id != id);
            renderBookmarks();
        }

        // 5. RENDER BOOKMARKS TO DOM
        function renderBookmarks() {
            bookmarkList.innerHTML = "";

            // Filter bookmarks
            let filteredBookmarks = bookmarks;
            if (currentFilter !== "All") {
                filteredBookmarks = bookmarks.filter(b => b.category === currentFilter);
            }

            // Show/hide empty message
            if (filteredBookmarks.length === 0) {
                emptyMsg.style.display = "block";
                bookmarkList.style.display = "none";
            } else {
                emptyMsg.style.display = "none";
                bookmarkList.style.display = "block";

                // Create DOM elements for each bookmark
                filteredBookmarks.forEach(bookmark => {
                    const li = document.createElement("li");
                    li.className = "bookmark-item";

                    const infoDiv = document.createElement("div");
                    infoDiv.className = "bookmark-info";

                    const h3 = document.createElement("h3");
                    h3.textContent = bookmark.title;

                    const a = document.createElement("a");
                    a.href = bookmark.url;
                    a.target = "_blank";
                    a.textContent = bookmark.url;

                    const tag = document.createElement("span");
                    tag.className = "category-tag";
                    tag.textContent = bookmark.category;

                    const delBtn = document.createElement("button");
                    delBtn.className = "delete-btn";
                    delBtn.innerHTML = '<i class="fas fa-trash"></i>';
                    delBtn.addEventListener("click", () => deleteBookmark(bookmark.id));

                    infoDiv.appendChild(h3);
                    infoDiv.appendChild(a);
                    infoDiv.appendChild(document.createElement("br"));
                    infoDiv.appendChild(tag);

                    li.appendChild(infoDiv);
                    li.appendChild(delBtn);
                    bookmarkList.appendChild(li);
                });
            }
        }

        // 6. FILTER LOGIC
        filterBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                filterBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                currentFilter = btn.dataset.category;
                renderBookmarks();
            });
        });

        // 7. EVENT LISTENERS
        addBtn.addEventListener("click", addBookmark);
        
        urlInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") addBookmark();
        });

        // Initial render
        renderBookmarks();