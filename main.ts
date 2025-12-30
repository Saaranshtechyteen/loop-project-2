let multiple = game.askForNumber("Enter the multiple:")
let num = game.askForNumber("Enter the number:")

let answer = num % multiple

if (answer == 0) {
    game.splash(num + " is a multiple of " + multiple)
} else {
    game.splash(num + " is NOT a multiple of " + multiple)
}

game.splash("--- Finish ---")
