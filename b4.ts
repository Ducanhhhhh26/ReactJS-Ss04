function handle(value:string | number) {
    if (typeof value === "string") {
        console.log(value.length);
        
    } else {
        console.log("Day la so chan");
    }
    return "";
}       
handle("Hello, TypeScript!");
handle(42);