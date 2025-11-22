function navigateTo(path) {
    window.location.href = path;
}

// 数据管理
class DataManager {
    constructor(storageKey) {
        this.storageKey = storageKey;
    }

    getData() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : [];
    }

    saveData(data) {
        localStorage.setItem(this.storageKey, JSON.stringify(data));
    }

    addItem(item) {
        const data = this.getData();
        item.id = Date.now().toString();
        item.timestamp = new Date().toISOString();
        data.push(item);
        this.saveData(data);
        return item;
    }

    updateItem(id, updatedItem) {
        const data = this.getData();
        const index = data.findIndex(item => item.id === id);
        if (index !== -1) {
            data[index] = { ...data[index], ...updatedItem };
            this.saveData(data);
            return true;
        }
        return false;
    }

    deleteItem(id) {
        const data = this.getData();
        const filteredData = data.filter(item => item.id !== id);
        this.saveData(filteredData);
        return filteredData.length !== data.length;
    }
}

// 权限管理
class AuthManager {
    static isAuthor() {
        return localStorage.getItem('isAuthor') === 'true';
    }

    static setAuthor(status) {
        localStorage.setItem('isAuthor', status.toString());
    }

    static verifyPassword(password) {
        return password === 'yqdjz116514';
    }
}