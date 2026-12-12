// Filter the books when the selected category changes.
const category = document.getElementById("category");
const books = document.querySelectorAll(".book-card");

category.addEventListener("change", function () {
    books.forEach(function (book) {
        book.hidden = category.value !== "All" &&
                      book.dataset.category !== category.value;
    });
});
