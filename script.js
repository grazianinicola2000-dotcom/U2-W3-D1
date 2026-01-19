const users = [];
const pets = [];

class Utente {
  constructor(_firstName, _lastName, _age, _location) {
    this.firstName = _firstName;
    this.lastName = _lastName;
    this.age = Number(_age);
    this.location = _location;
  }

  compareAge(averageUser) {
    if (this.age > averageUser.age) {
      return `${this.firstName} è più vecchio dell'utente medio`;
    } else if (this.age === averageUser.age) {
      return `${this.firstName} ha la stessa età dell'utente medio`;
    } else {
      return `${this.firstName} è più giovane dell'utente medio`;
    }
  }
}

class Pet {
  constructor(_owner, _name, _species, _breed) {
    this.owner = _owner;
    this.name = _name;
    this.species = _species;
    this.breed = _breed;
  }
}

const formOwner = document.getElementById("owner-form");
formOwner.addEventListener("submit", function (e) {
  e.preventDefault();

  const ownerName = document.getElementById("inputOwnerName");
  const ownerLastName = document.getElementById("inputOwnerLastName");
  const ownerAge = document.getElementById("inputOwnerAge");
  const ownerLocation = document.getElementById("inputOwnerLocation");

  const ut1 = new Utente(ownerName.value, ownerLastName.value, ownerAge.value, ownerLocation.value);

  users.push(ut1);
  console.log(users);

  if (users.length > 1) {
    const compareAge = document.getElementById("ageResult");
    if (users[users.length - 1].age === users[users.length - 2].age) {
      compareAge.textContent = `${users[users.length - 1].firstName} is the same age as ${users[users.length - 2].firstName}`;
    } else if (users[users.length - 1].age > users[users.length - 2].age) {
      compareAge.textContent = `${users[users.length - 1].firstName} is older than ${users[users.length - 2].firstName}`;
    } else {
      compareAge.textContent = `${users[users.length - 1].firstName} is younger than ${users[users.length - 2].firstName}`;
    }
  } else {
  }

  const ownerDropdown = document.getElementById("ownerChooser");
  const tag = document.createElement("option");
  tag.textContent = ut1.firstName + " " + ut1.lastName;
  ownerDropdown.appendChild(tag);

  formOwner.reset();
});

const formPet = document.getElementById("pet-form");
formPet.addEventListener("submit", function (e) {
  e.preventDefault();

  const petName = document.getElementById("inputPetName");
  const petSpecies = document.getElementById("inputPetSpecies");
  const petBreed = document.getElementById("inputPetBreed");
  const petOwner = document.getElementById("ownerChooser");

  const pet1 = new Pet(petOwner.value, petName.value, petSpecies.value, petBreed.value);

  pets.push(pet1);
  console.log(pets);

  const compareOwnerResult = document.getElementById("compareOwnerResult");

  if (pets.length > 1) {
    if (pets[pets.length - 1].owner === pets[pets.length - 2].owner) {
      compareOwnerResult.textContent = "The Owner is the same of the previous pet";
    } else {
      compareOwnerResult.textContent = "";
    }
  } else {
  }

  formPet.reset();
});
