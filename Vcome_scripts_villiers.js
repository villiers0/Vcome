class VilliersManager {
    constructor() {
        this.dataManager = new DataManager('villiers_settings');
        this.currentSection = 'double-kings';
        this.editingId = null;
        this.init();
    }

    init() {
        this.showSection('double-kings');
    }

    showSection(section) {
        this.currentSection = section;
        this.renderContent();
    }

    renderContent() {
        const contentDiv = document.getElementById('content');
        const data = this.dataManager.getData().filter(item => item.section === this.currentSection);

        let html = `
            <div class="setting-container">
                <h2>${this.getSectionName(this.currentSection)}</h2>
                <div class="editor">
                    <textarea id="newSetting" placeholder="请输入新的设定..."></textarea>
                    <button onclick="villiersManager.addNewSetting()">添加设定</button>
                </div>
                <div id="settingsList">
        `;

        data.forEach(item => {
            html += `
                <div class="setting-item">
                    <h3>设定 #${item.id.slice(-4)}</h3>
                    <p>${item.content}</p>
                    <small>创建时间: ${new Date(item.timestamp).toLocaleString()}</small>
                    <div class="actions">
                        <button class="edit" onclick="villiersManager.editSetting('${item.id}')">编辑</button>
                        <button class="delete" onclick="villiersManager.deleteSetting('${item.id}')">删除</button>
                    </div>
                </div>
            `;
        });

        html += `</div></div>`;
        contentDiv.innerHTML = html;
    }

    getSectionName(section) {
        const sections = {
            'double-kings': '双王',
            'glory': '荣光',
            'afterglow': '余晖',
            'severe': '凛冬',

        };
        return sections[section] || section;
    }

    addNewSetting() {
        const content = document.getElementById('newSetting').value.trim();
        if (!content) return;

        const newItem = {
            section: this.currentSection,
            content: content,
            author: 'villiers'
        };

        this.dataManager.addItem(newItem);
        document.getElementById('newSetting').value = '';
        this.renderContent();
    }

    editSetting(id) {
        const data = this.dataManager.getData();
        const item = data.find(item => item.id === id);
        if (item) {
            document.getElementById('settingContent').value = item.content;
            this.editingId = id;
            document.getElementById('editorModal').style.display = 'block';
        }
    }

    saveSetting() {
        const content = document.getElementById('settingContent').value.trim();
        if (!content || !this.editingId) return;

        this.dataManager.updateItem(this.editingId, { content: content });
        this.closeEditor();
        this.renderContent();
    }

    deleteSetting(id) {
        if (confirm('确定要删除这个设定吗？')) {
            this.dataManager.deleteItem(id);
            this.renderContent();
        }
    }

    closeEditor() {
        document.getElementById('editorModal').style.display = 'none';
        this.editingId = null;
    }
}

// 模态框样式
const modalStyle = document.createElement('style');
modalStyle.textContent = `
.modal {
    display: none;
    position: fixed;
    z-index: 1000;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0,0,0,0.5);
}

.modal-content {
    background-color: white;
    margin: 15% auto;
    padding: 20px;
    border-radius: 10px;
    width: 80%;
    max-width: 500px;
}

.modal-content textarea {
    width: 100%;
    height: 150px;
    margin: 10px 0;
}
`;
document.head.appendChild(modalStyle);

const villiersManager = new VilliersManager();

// 全局函数供HTML调用
function showSection(section) {
    villiersManager.showSection(section);
}

function saveSetting() {
    villiersManager.saveSetting();
}

function closeEditor() {
    villiersManager.closeEditor();
}