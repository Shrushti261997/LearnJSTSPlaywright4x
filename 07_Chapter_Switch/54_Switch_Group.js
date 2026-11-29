let browser = "Brave";

switch(browser){
    case "Chrome":
    case "Edge":
    case "Brave":
    case "Opera":
        console.log("Chromium Project");
        break;
    case "FireFox":
        console.log("Mozilla Project");
        break;
    case "Safari":
        console.log("Apple browser - uses JavascriptCore engine");
        break;
    default:
        console.log("unknow browser - manual testing needed");
}