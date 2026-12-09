/**
 * Frontend CRUD dla /api/messages.
 * Zasady: brak logiki biznesowej, czytelne funkcje, obsługa błędów, stan w jednym miejscu.
 */
(() => {
    'use strict';

    // Adres API: domyślnie ten sam serwer (localhost),
    // na GitHub Pages ustawiany w config.js (window.API_BASE_URL).
    const API_URL = (window.API_BASE_URL || '') + '/api/messages';

    // ---- Elementy DOM ----
    const form = document.getElementById('message-form');
    const formTitle = document.querySelector('[data-form-mode]');
    const messageIdInput = document.getElementById('message-id');
    const contentInput = document.getElementById('message-content');
    const submitBtn = document.getElementById('submit-btn');
    const cancelBtn = document.getElementById('cancel-btn');
    const formError = document.getElementById('form-error');
    const listEl = document.getElementById('message-list');
    const loadingEl = document.getElementById('loading');
    const emptyEl = document.getElementById('empty-state');
    const reloadBtn = document.getElementById('reload-btn');

    // ---- Stan aplikacji ----
    let editingId = null;

    // ---- Pomocnicze ----
    const escapeHtml = (value) => {
        const div = document.createElement('div');
        div.textContent = value ?? '';
        return div.innerHTML;
    };

    const formatDate = (iso) => {
        if (!iso) return '';
        const date = new Date(iso);
        return date.toLocaleString('pl-PL', {
            day: '2-digit', month: '2-digit', year: 'numeric',
            hour: '2-digit', minute: '2-digit',
        });
    };

    const showError = (message) => {
        formError.textContent = message;
        formError.classList.remove('hidden');
    };

    const hideError = () => formError.classList.add('hidden');

    const setFormMode = (mode) => {
        editingId = mode === 'edit' ? messageIdInput.value : null;
        formTitle.textContent = mode === 'edit' ? 'Edytuj wiadomość' : 'Dodaj wiadomość';
        submitBtn.textContent = mode === 'edit' ? 'Zapisz zmiany' : 'Dodaj';
        cancelBtn.classList.toggle('hidden', mode !== 'edit');
    };

    const resetForm = () => {
        form.reset();
        messageIdInput.value = '';
        setFormMode('create');
        hideError();
        contentInput.focus();
    };

    // ---- Komunikacja z API ----
    const apiRequest = async (url, options = {}) => {
        const response = await fetch(url, {
            headers: { 'Content-Type': 'application/json' },
            ...options,
        });
        if (!response.ok) {
            const body = await response.json().catch(() => null);
            const message = body && body.message ? body.message : `Błąd serwera (${response.status})`;
            throw new Error(message);
        }
        return response.status === 204 ? null : response.json();
    };

    // ---- Renderowanie ----
    const renderMessage = (message) => `
        <li class="message-item" data-id="${message.id}">
            <div class="message-content">
                <p class="text">${escapeHtml(message.content)}</p>
                <span class="meta">Utworzono: ${formatDate(message.createdAt)}</span>
            </div>
            <div class="message-actions">
                <button class="btn btn-ghost btn-sm" data-action="edit" type="button">✏️ Edytuj</button>
                <button class="btn btn-danger btn-sm" data-action="delete" type="button">🗑 Usuń</button>
            </div>
        </li>
    `;

    const renderList = (messages) => {
        listEl.innerHTML = messages.map(renderMessage).join('');
        emptyEl.classList.toggle('hidden', messages.length > 0);
    };

    const loadMessages = async () => {
        loadingEl.classList.remove('hidden');
        emptyEl.classList.add('hidden');
        try {
            const messages = await apiRequest(API_URL);
            renderList(messages);
        } catch (error) {
            listEl.innerHTML = '';
            emptyEl.textContent = `Nie udało się pobrać danych: ${error.message}`;
            emptyEl.classList.remove('hidden');
        } finally {
            loadingEl.classList.add('hidden');
        }
    };

    // ---- Operacje CRUD ----
    const saveMessage = async (event) => {
        event.preventDefault();
        hideError();

        const content = contentInput.value.trim();
        if (!content) {
            showError('Treść wiadomości nie może być pusta.');
            return;
        }

        const isEdit = Boolean(editingId);
        const url = isEdit ? `${API_URL}/${editingId}` : API_URL;
        const method = isEdit ? 'PUT' : 'POST';

        try {
            submitBtn.disabled = true;
            await apiRequest(url, { method, body: JSON.stringify({ content }) });
            resetForm();
            await loadMessages();
        } catch (error) {
            showError(error.message);
        } finally {
            submitBtn.disabled = false;
        }
    };

    const startEdit = (item) => {
        const textEl = item.querySelector('.message-content .text');
        const currentText = textEl.textContent;

        item.innerHTML = `
            <div class="form-row" style="flex:1;">
                <input type="text" class="edit-input" maxlength="255" value="${escapeHtml(currentText)}">
            </div>
            <div class="message-actions">
                <button class="btn btn-primary btn-sm" data-action="confirm" type="button">✔ Zapisz</button>
                <button class="btn btn-ghost btn-sm" data-action="cancel" type="button">✖ Anuluj</button>
            </div>
        `;
        item.querySelector('.edit-input').focus();
    };

    const confirmEdit = async (item) => {
        const id = item.dataset.id;
        const content = item.querySelector('.edit-input').value.trim();

        if (!content) {
            alert('Treść nie może być pusta.');
            return;
        }

        try {
            await apiRequest(`${API_URL}/${id}`, {
                method: 'PUT',
                body: JSON.stringify({ content }),
            });
            await loadMessages();
        } catch (error) {
            alert(error.message);
        }
    };

    const deleteMessage = async (item) => {
        const id = item.dataset.id;
        if (!window.confirm('Czy na pewno usunąć tę wiadomość?')) return;

        try {
            await apiRequest(`${API_URL}/${id}`, { method: 'DELETE' });
            await loadMessages();
        } catch (error) {
            alert(error.message);
        }
    };

    // ---- Zdarzenia ----
    form.addEventListener('submit', saveMessage);
    cancelBtn.addEventListener('click', resetForm);
    reloadBtn.addEventListener('click', loadMessages);

    listEl.addEventListener('click', (event) => {
        const button = event.target.closest('button[data-action]');
        if (!button) return;

        const item = button.closest('.message-item');
        switch (button.dataset.action) {
            case 'edit':
                startEdit(item);
                break;
            case 'confirm':
                confirmEdit(item);
                break;
            case 'cancel':
                loadMessages();
                break;
            case 'delete':
                deleteMessage(item);
                break;
            default:
                break;
        }
    });

    // ---- Start ----
    loadMessages();
})();
