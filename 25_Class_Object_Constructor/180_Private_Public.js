class Browser{
    constructor(name){
        this.name=name;
        this.isOpen= true;
        console.log(name + " launched");
    }

    startBrowser(){
        console.log("Starting the browser");
    }

    closeBrowser(){
        console.log("Closing the Browser");
        
    }
}

let chrome = new Browser("Chrome");
let firefox = new Browser("firefox");

console.log(chrome.name);
console.log(chrome.isOpen);
chrome.startBrowser();
chrome.closeBrowser();