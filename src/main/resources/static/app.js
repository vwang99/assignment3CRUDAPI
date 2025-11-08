// index.html — GET all dogs
if (document.getElementById('dog-list')) {
  fetch('/dogs')
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById('dog-list');
      data.forEach(dog => {
        container.innerHTML += `
          <div>
            <h3>${dog.name}</h3>
            <p>${dog.description}</p>
            <a href="dog-details.html?id=${dog.dogId}">View</a>
            <a href="dog-update.html?id=${dog.dogId}">Edit</a>
            <a href="#" onclick="deleteDog(${dog.dogId})">Delete</a>
          </div>
        `;
      });
    });
}

// dog-details.html — GET one dog
if (document.getElementById('dog-name')) {
  const id = new URLSearchParams(window.location.search).get('id');
  fetch(`/dogs/${id}`)
    .then(res => res.json())
    .then(dog => {
      document.getElementById('dog-name').textContent = dog.name;
      document.getElementById('dog-description').textContent = dog.description;
      document.getElementById('dog-breed').textContent = dog.breed;
      document.getElementById('dog-age').textContent = dog.age;
      document.getElementById('dog-date').textContent = dog.activeDate;
      document.getElementById('edit-link').href = `dog-update.html?id=${dog.dogId}`;
    });

  document.getElementById('delete-btn').addEventListener('click', () => {
    fetch(`/dogs/${id}`, { method: 'DELETE' })
      .then(() => window.location.href = 'index.html');
  });
}

// dog-create.html — POST new dog
if (document.getElementById('create-form')) {
  document.getElementById('create-form').addEventListener('submit', e => {
    e.preventDefault();
    const dog = {
      name: e.target.name.value,
      description: e.target.description.value,
      breed: e.target.breed.value,
      age: parseFloat(e.target.age.value),
      activeDate: e.target.activeDate.value
    };

    fetch('/dogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dog)
    })
    .then(() => window.location.href = 'index.html');
  });
}

// dog-update.html — PUT update dog
if (document.getElementById('update-form')) {
  const id = new URLSearchParams(window.location.search).get('id');

  fetch(`/dogs/${id}`)
    .then(res => res.json())
    .then(dog => {
      document.getElementById('name').value = dog.name;
      document.getElementById('description').value = dog.description;
      document.getElementById('breed').value = dog.breed;
      document.getElementById('age').value = dog.age;
      document.getElementById('activeDate').value = dog.activeDate;
    });

  document.getElementById('update-form').addEventListener('submit', e => {
    e.preventDefault();
    const updatedDog = {
      name: document.getElementById('name').value,
      description: document.getElementById('description').value,
      breed: document.getElementById('breed').value,
      age: parseFloat(document.getElementById('age').value),
      activeDate: document.getElementById('activeDate').value
    };

    fetch(`/dogs/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedDog)
    })
    .then(() => window.location.href = `dog-details.html?id=${id}`);
  });
}

// Shared delete function for index.html
function deleteDog(id) {
  fetch(`/dogs/${id}`, { method: 'DELETE' })
    .then(() => window.location.href = 'index.html');
}
