function mkElemD (idName, className) {
    let allClasses = [...arguments]
    let item = document.createElement('div');
    item.setAttribute('id', idName);

    for(let i = 1; i < allClasses.length; i++) {
        item.classList.add(allClasses[i]);
    }

    return item;
};

function mkClassInput (value, className){
    let item = document.createElement('div');
    let allClasses = [...arguments];

    for (let i = 1; i < allClasses.length; i++){
        item.classList.add(allClasses[i]);
    }

    item.innerText = value;

    return item;
};

function appendMultip(parent, children) {
    let appendItems = [...arguments];
    let parentItem = parent;
    for(let i = 1; i < appendItems.length; i++){
        parentItem.appendChild(appendItems[i]);
    };

    return parentItem;
}

export {mkElemD, mkClassInput, appendMultip};