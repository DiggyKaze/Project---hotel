let selectedRoom = ""; // Variabel för att hålla reda på det valda rummet

function selectRoom(roomType) {
    selectedRoom = roomType;

    document.querySelector(".room-selection").style.display = "none"; // Dölj rumsvalet
    document.getElementById("booking-form").style.display = "block"; // Visa bokningsformuläret
    document.getElementById("chosen-message").textContent = "Du har valt: " + roomType; // Visa det valda rummet i bokningsformuläret
    document.getElementById("step-1").style.display = "block"; // Visa första steget i bokningsprocessen
    document.getElementById("step-2").style.display = "none"; // Dölj andra steget i bokningsprocessen
    document.getElementById("room-title").style.display = "none"; // Dölj rumsvalets titel

    if (roomType === "Suite") {                                             // Om det valda rummet är en Suite, döljs frukostalternativet eftersom det ingår gratis frukost.
        document.getElementById("breakfast-option").style.display = "none";
        document.getElementById("breakfast").checked = false;
    } else {
        document.getElementById("breakfast-option").style.display = "block";
    }
}

function goToStep2() {                                          // Funktion för att gå vidare till steg 2 i bokningsprocessen, där användaren kan välja tillval som frukost och middag.
    const guests = document.getElementById("guests").value;
    const rum = document.getElementById("rum").value;
    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;

    if (!guests || !rum || !checkin || !checkout) { // Kontrollera att alla bokningsdetaljer är ifyllda innan man går vidare till steg 2. Om någon detalj saknas, visas en varning och användaren måste fylla i alla detaljer innan de kan gå vidare.
        alert("Fyll i alla bokningsdetaljer först.");
        return;
    }

    document.getElementById("step-1").style.display = "none"; // Dölj första steget i bokningsprocessen
    document.getElementById("step-2").style.display = "block"; // Visa andra steget i bokningsprocessen
}

function backToStep1() {                                    // Funktion för att gå tillbaka till steg 1 i bokningsprocessen, där användaren kan ändra sina bokningsdetaljer.
    document.getElementById("step-2").style.display = "none"; //  Dölj andra steget i bokningsprocessen
    document.getElementById("step-1").style.display = "block"; // Visa första steget i bokningsprocessen
}

function backToRooms() {                                            // Funktion för att gå tillbaka till rumsvalet, där användaren kan välja ett annat rum eller ändra sitt val.
    document.querySelector(".room-selection").style.display = "flex"; // Visa rumsvalet
    document.getElementById("room-title").style.display = "block"; // Visa rumsvalets titel
    document.getElementById("booking-form").style.display = "none"; // Dölj bokningsformuläret
    document.getElementById("booking-form").reset();
    selectedRoom = ""; // Återställ det valda rummet till en tom sträng
}

const form = document.getElementById("booking-form"); // Hämta bokningsformuläret från HTML-dokumentet
const confirmationBox = document.getElementById("confirmation"); // Hämta bekräftelseboxen från HTML-dokumentet, som används för att visa en bekräftelse på bokningen efter att formuläret har skickats in.
const confirmationText = document.getElementById("confirmation-text"); // Hämta elementet för bekräftelsetexten från HTML-dokumentet, där den detaljerade bekräftelsetexten kommer att visas efter att formuläret har skickats in.

if (form) { // Kontrollera att formuläret finns innan
    form.addEventListener("submit", function (event)  { // Lägg till en event listener för formulärets submit-händelse, som triggas när användaren skickar in bokningsformuläret.
        event.preventDefault();

        const name = document.getElementById("name").value;  
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;

        const guests = document.getElementById("guests").value;
        const rum = document.getElementById("rum").value;
        const checkin = document.getElementById("checkin").value;
        const checkout = document.getElementById("checkout").value;

        const breakfast = document.getElementById("breakfast").checked;
        const dinner = document.getElementById("dinner").checked;

        if (!name || !email || !phone) {                                    // Kontrollera att namn, e-post och telefonnummer är ifyllda innan bokningen kan bekräftas. Om någon av dessa uppgifter saknas, visas en varning och användaren måste fylla i alla kontaktuppgifter innan de kan slutföra bokningen.
            alert("Fyll i namn, e-post och telefonnummer innan du bokar.");
            return;
        }

        let extras = [];                        // Skapa en array för att hålla reda på de valda tillvalen (frukost och middag) som användaren har valt i bokningsformuläret. Om användaren har valt frukost eller middag, läggs dessa till i arrayen för att senare inkluderas i bekräftelsetexten.

        if (selectedRoom === "Suite") {             // Om det valda rummet är en Suite, läggs "Gratis frukost ingår" till i arrayen extras, eftersom frukost ingår gratis för alla som bokar en Suite.
            extras.push("Gratis frukost ingår");
        } else if (breakfast) {                 // Om användaren har valt frukost som tillval, läggs "Frukost" till i arrayen extras, vilket indikerar att frukostalternativet har valts i bokningsformuläret.
            extras.push("Frukost");
        }

        if (dinner) {                           // Om användaren har valt middag som tillval, läggs "Middag" till i arrayen extras, vilket indikerar att middagsalternativet har valts i bokningsformuläret.
            extras.push("Middag");
        }

        let extrasText = extras.length > 0 ? extras.join(", ") : "Inga tillval"; // Skapa en textsträng för att visa de valda tillvalen i bekräftelsetexten. Om det finns några tillval i arrayen extras, sammanfogas dessa till en kommaseparerad sträng. Om inga tillval har valts, sätts texten till "Inga tillval".

        form.style.display = "none"; // Dölj bokningsformuläret efter att det har skickats in, så att användaren inte kan ändra sina uppgifter efter att bokningen har bekräftats.

        confirmationText.textContent = // Skapa en detaljerad bekräftelsetext som sammanfattar bokningsinformationen, inklusive det valda rummet, antal gäster, inchecknings- och utcheckningsdatum, kontaktuppgifter och eventuella tillval. Denna text visas i bekräftelseboxen efter att formuläret har skickats in.
            `${name}, din bokning av ${rum} ${selectedRoom}-rum för ${guests} gäst från ${checkin} till ${checkout} är nu bekräftad. Telefonnummer: ${phone}. Tillval: ${extrasText}.`;

        confirmationBox.style.display = "block"; // Visa bekräftelseboxen med den detaljerade bekräftelsetexten efter att bokningen har bekräftats.
    });
}
