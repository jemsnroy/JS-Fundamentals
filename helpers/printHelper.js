
export function printAge(age) {
    console.log("You are " + age + " years old.");
}

class customerDetails{

    /**
     * This method prints the first name of the customer.
     * @param {*} firstname 
     */
    printFirstName(firstname) {
        console.log("First Name: " + firstname);
    }
    /**
     * This method prints the last name of the customer.
     * @param {*} lastname 
     */
    printLastName(lastname) {
        console.log("Last Name: " + lastname);
    }
}

export const customer = new customerDetails();
