(function () {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    let selectionMode = false;

    // Création du panneau flottant en bas à droite
    const panel = document.createElement("div");
    panel.style.cssText = `
    position: fixed; bottom: 20px; right: 20px; z-index: 99999;
    background: #202123; color: #fff; padding: 10px 14px;
    border-radius: 10px; box-shadow: 0 4px 12px rgba(0,0,0,0.4);
    display: flex; gap: 8px; align-items: center; font-family: sans-serif;
    font-size: 13px; border: 1px solid #444;
    `;

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Sélectionner";
    toggleBtn.style.cssText = "background:#3b82f6;color:#fff;border:none;padding:6px 10px;border-radius:6px;cursor:pointer;";

    const selectAllBtn = document.createElement("button");
    selectAllBtn.textContent = "Tout cocher";
    selectAllBtn.style.cssText = "background:#4b5563;color:#fff;border:none;padding:6px 10px;border-radius:6px;cursor:pointer;display:none;";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Supprimer (0)";
    deleteBtn.style.cssText = "background:#ef4444;color:#fff;border:none;padding:6px 10px;border-radius:6px;cursor:pointer;display:none;";

    panel.appendChild(toggleBtn);
    panel.appendChild(selectAllBtn);
    panel.appendChild(deleteBtn);
    document.body.appendChild(panel);

    function updateCount() {
        const allCbs = Array.from(document.querySelectorAll(".cgpt-bulk-cb"));
        const checkedCount = allCbs.filter((cb) => cb.checked).length;
        deleteBtn.textContent = `Supprimer (${checkedCount})`;

        // Met à jour le libellé du bouton Tout cocher / Tout décocher
        if (allCbs.length > 0 && checkedCount === allCbs.length) {
            selectAllBtn.textContent = "Tout décocher";
        } else {
            selectAllBtn.textContent = "Tout cocher";
        }
    }

    function getRowElement(titleEl) {
        return titleEl.closest("a") || titleEl.closest("li") || titleEl.parentElement?.parentElement;
    }

    function renderCheckboxes() {
        const titles = document.querySelectorAll('[data-thread-title="true"]');
        titles.forEach((titleEl) => {
            const row = getRowElement(titleEl);
            if (!row) return;

            if (selectionMode) {
                if (!row.querySelector(".cgpt-bulk-cb")) {
                    row.style.display = "flex";
                    row.style.alignItems = "center";

                    const cb = document.createElement("input");
                    cb.type = "checkbox";
                    cb.className = "cgpt-bulk-cb";
                    cb.style.cssText = `
                    appearance: auto !important;
                    -webkit-appearance: checkbox !important;
                    width: 16px !important;
                    height: 16px !important;
                    min-width: 16px !important;
                    margin: 0 8px 0 4px !important;
                    cursor: pointer !important;
                    accent-color: #ef4444 !important;
                    z-index: 9999 !important;
                    position: relative !important;
                    display: inline-block !important;
                    `;
                    cb.addEventListener("click", (e) => {
                        e.stopPropagation();
                        updateCount();
                    });
                    row.prepend(cb);
                }
            } else {
                const cb = row.querySelector(".cgpt-bulk-cb");
                if (cb) cb.remove();
            }
        });
        updateCount();
    }

    // Action du bouton Tout cocher / Tout décocher
    selectAllBtn.addEventListener("click", () => {
        const allCbs = Array.from(document.querySelectorAll(".cgpt-bulk-cb"));
        const shouldCheck = allCbs.some((cb) => !cb.checked);
        allCbs.forEach((cb) => {
            cb.checked = shouldCheck;
        });
        updateCount();
    });

    toggleBtn.addEventListener("click", () => {
        selectionMode = !selectionMode;
        toggleBtn.textContent = selectionMode ? "Annuler" : "Sélectionner";
        toggleBtn.style.background = selectionMode ? "#6b7280" : "#3b82f6";
        selectAllBtn.style.display = selectionMode ? "inline-block" : "none";
        deleteBtn.style.display = selectionMode ? "inline-block" : "none";
        renderCheckboxes();
    });

    deleteBtn.addEventListener("click", async () => {
        const selected = Array.from(document.querySelectorAll(".cgpt-bulk-cb:checked"));
        if (selected.length === 0) return;

        if (!confirm(`Supprimer définitivement ${selected.length} discussion(s) ?`)) return;

        deleteBtn.disabled = true;
        selectAllBtn.disabled = true;
        deleteBtn.textContent = "Suppression...";

        for (const cb of selected) {
            let row = cb.closest("li") || cb.parentElement;
            while (row && !row.querySelector("button") && row !== document.body) {
                row = row.parentElement;
            }
            if (!row) continue;

            row.dispatchEvent(new MouseEvent("pointerenter", { bubbles: true }));
            row.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
            row.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
            await sleep(200);

            const buttons = Array.from(row.querySelectorAll("button"));
            const menuBtn = buttons[buttons.length - 1];
            if (menuBtn) {
                menuBtn.click();
                await sleep(300);

                const menuItems = Array.from(document.querySelectorAll('[role="menuitem"]'));
                const delOption = menuItems.find((el) =>
                /delete|supprimer/i.test(el.textContent)
                );

                if (delOption) {
                    delOption.click();
                    await sleep(350);

                    const confirmBtn = Array.from(document.querySelectorAll("button")).find(
                        (btn) =>
                        /delete|supprimer/i.test(btn.textContent) &&
                        btn.closest('[role="dialog"]')
                    );
                    if (confirmBtn) {
                        confirmBtn.click();
                        await sleep(600);
                    }
                }
            }
        }

        deleteBtn.disabled = false;
        selectAllBtn.disabled = false;
        selectionMode = false;
        toggleBtn.textContent = "Sélectionner";
        toggleBtn.style.background = "#3b82f6";
        selectAllBtn.style.display = "none";
        deleteBtn.style.display = "none";
        renderCheckboxes();
    });

    setInterval(() => {
        if (selectionMode) renderCheckboxes();
    }, 1500);
})();
