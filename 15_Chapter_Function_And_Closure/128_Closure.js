function startBrowser() { // startBrowser is the outer function, a closure is created when it is called
    let name = "edge"; // name is a local variable created by startBrowser

    function installBrowser() {
        console.log(name);
    }

    return installBrowser; // installBrowser is the inner function, a closure
}

const runTc = startBrowser(); 
// Closure is created here, 
// installBrowser function has access to the variable name even after startBrowser has finished executing
runTc(); // Output: edge