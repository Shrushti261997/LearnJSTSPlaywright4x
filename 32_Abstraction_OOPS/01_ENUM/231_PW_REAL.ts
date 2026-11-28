enum Browser {
    Chrome = "chrome",
    Firefox = "firefox",
    Safari = "Safari",
    Edge = "Edge"
}

function launchBrowser (browser: Browser ): void{
    switch(browser){
        case Browser.Chrome:
            console.log("Launching Chromium(Chrome v120)");
            break;

        case Browser.Firefox:
            console.log("Launching Gecko (FireFox v115)");
            break;
            
        case Browser.Edge:
            console.log("Launching Edge (Edge v11)");
            break;

        case Browser.Safari:
            console.log("Launching Safari (Safari v15)");
            break;
            
            
    }
}

console.log(Browser.Safari);
