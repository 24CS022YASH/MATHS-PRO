import { mountExpressionBuilder } from './modules/expressionBuilder.js';
import { mountVenn } from './modules/venn.js';
import { mountQuantifiers } from './modules/quantifiers.js';

function initTabs() {
    const buttons = Array.from(document.querySelectorAll('.tab-button'));
    const sections = Array.from(document.querySelectorAll('.tab-section'));
    function activate(targetSelector) {
        buttons.forEach(b => b.classList.toggle('active', b.dataset.target === targetSelector));
        sections.forEach(s => s.classList.toggle('active', `#${s.id}` === targetSelector));
        history.replaceState(null, '', targetSelector);
    }
    buttons.forEach(btn => btn.addEventListener('click', () => activate(btn.dataset.target)));
}

function mountSections() {
    mountExpressionBuilder(document.getElementById('builder'));
    mountVenn(document.getElementById('venn'));
    mountQuantifiers(document.getElementById('quantifiers'));
}

initTabs();
mountSections();

