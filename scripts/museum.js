"use strict";

const video = document.querySelector("#museum-video");
const videoPlaceholder = document.querySelector("#museum-video-placeholder");

function showVideoPlaceholder() {
    video.hidden = true;
    videoPlaceholder.hidden = false;
}

video.addEventListener("error", showVideoPlaceholder);
video.addEventListener("loadedmetadata", () => {
    video.hidden = false;
    videoPlaceholder.hidden = true;
});

if (video.error) {
    showVideoPlaceholder();
}

const form = document.querySelector("#museum-note-form");
const visitor = form.elements.namedItem("visitor");
const topic = form.elements.namedItem("topic");
const comment = form.elements.namedItem("comment");
const deleteButton = document.querySelector("#delete-museum-note");
const savedNote = document.querySelector("#saved-museum-note");
const status = document.querySelector("#note-status");
const storageKey = "scriabin-museum-note-v1";

function renderNote(note) {
    const article = document.createElement("article");
    const title = document.createElement("h3");
    const author = document.createElement("p");
    const text = document.createElement("p");

    article.className = "saved-note";
    title.textContent = note.topic;
    author.textContent = note.visitor;
    text.textContent = note.comment;
    article.append(title, author, text);
    savedNote.replaceChildren(article);
    deleteButton.hidden = false;
}

try {
    const note = JSON.parse(localStorage.getItem(storageKey));
    if (note && typeof note.visitor === "string" && typeof note.topic === "string"
        && typeof note.comment === "string") {
        visitor.value = note.visitor;
        topic.value = note.topic;
        comment.value = note.comment;
        renderNote(note);
    }
} catch {
    status.textContent = "Не удалось восстановить заметку из хранилища браузера.";
}

comment.addEventListener("input", () => comment.setCustomValidity(""));

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const note = {
        visitor: visitor.value.trim(),
        topic: topic.value,
        comment: comment.value.trim()
    };

    if (!note.comment) {
        comment.setCustomValidity("Напишите ваше впечатление.");
        comment.reportValidity();
        return;
    }

    try {
        localStorage.setItem(storageKey, JSON.stringify(note));
    } catch {
        status.textContent = "Хранилище браузера недоступно. Заметку не удалось сохранить.";
        return;
    }

    renderNote(note);
    status.textContent = "Заметка сохранена.";
});

deleteButton.addEventListener("click", () => {
    try {
        localStorage.removeItem(storageKey);
    } catch {
        status.textContent = "Не удалось удалить заметку из хранилища браузера.";
        return;
    }

    savedNote.replaceChildren();
    form.reset();
    comment.setCustomValidity("");
    deleteButton.hidden = true;
    status.textContent = "Заметка удалена.";
    visitor.focus();
});

form.hidden = false;
