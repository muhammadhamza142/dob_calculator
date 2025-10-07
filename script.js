function calculateAge() {
  const dob = document.getElementById("dob").value;
  if (!dob) {
    alert("Please select your date of birth!");
    return;
  }

  const today = new Date();
  const birthDate = new Date(dob);

  // Calculate age
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  // Next birthday
  let nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
  if (today > nextBirthday) {
    nextBirthday.setFullYear(today.getFullYear() + 1);
  }

  const diffTime = nextBirthday - today;
  const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  // Days passed since last birthday
  let lastBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
  if (today < lastBirthday) {
    lastBirthday.setFullYear(today.getFullYear() - 1);
  }
  const daysPassed = Math.floor((today - lastBirthday) / (1000 * 60 * 60 * 24));

  // Display result
  let message = `You are ${age} years old.<br>`;
  if (daysLeft === 365 || daysLeft === 366) {
    message += "Happy Birthday! Today is your birthday!";
  } else if (today < nextBirthday) {
    message += `Your birthday is coming in ${daysLeft} days.`;
  } else {
    message += `Your birthday was ${daysPassed} days ago.`;
  }

  document.getElementById("result").innerHTML = message;
}
