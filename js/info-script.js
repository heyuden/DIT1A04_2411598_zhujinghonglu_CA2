// this is the content cards of each sub topics
//description, describes the content abit
//details, is the more detailed content card card information
//icon, gets the icon from bootstrap
var topics = [
  {
    title: "Using Strong Passwords",
    icon: "bi-shield-lock-fill",
    category: "Cybersecurity",
    description:
      "Strong passwords protect your accounts. Use at least 12 characters, mix letters, numbers, and symbols.",
    link: "#passwordChecker",
    details: "",
    image:
      "https://as1.ftcdn.net/v2/jpg/15/67/89/90/1000_F_1567899068_CIcz5Cb7eeyaP9iRbJvyZJQ3buahh3no.jpg",
    image2:
      "https://as1.ftcdn.net/v2/jpg/12/45/81/78/1000_F_1245817804_Kbi6BMmAvf2lIuKOG4n7qGMrc4VFM5RQ.jpg",
    image3:
      "https://as2.ftcdn.net/v2/jpg/05/23/50/77/1000_F_523507772_jQnkTIzAUgw28cS7RsG4dKrexpVrm7ac.jpg",
  },
  {
    title: "Cyber Threats Overview",
    icon: "bi-bug-fill",
    category: "Cybersecurity",
    description:
      "Cyber threats include phishing, malware, and data breaches. Understanding them helps you stay safe online.",
    details: `<h3><i class="bi bi-bug-fill me-2"></i>Cyber Threats Overview</h3>
                        <!-- this makes the badge with color on it too-->
                      <span class="badge bg-danger mb-3">Cybersecurity</span>

                      <p class="lead">Cyber threats are real—and constantly evolving. Knowing the types of threats out there is the first step to defending yourself.</p>
                    <!-- this makes the list of items -->
                      <ul class="list-group mb-4">
                      <li class="list-group-item"><strong>Phishing:</strong> Fake emails and websites designed to steal your credentials.</li>
                      <li class="list-group-item"><strong>Malware:</strong> Harmful software that damages or steals data.</li>
                      <li class="list-group-item"><strong>Ransomware:</strong> Locks your files until you pay to unlock them.</li>
                      <li class="list-group-item"><strong>Social Engineering:</strong> Tricking you into giving up confidential info.</li>
                      </ul>
                      <!-- this makes the tips: part of the content-->
                      <div class="alert alert-warning">
                      🔐 <strong>Tip:</strong> Never click suspicious links or attachments. Always verify the source!
                      </div>
                      `,

    link: "https://services2.imda.gov.sg/ctoaas/sme-cyberresilience-programme-landing?utm_source=google&utm_medium=cpc&utm_content=sme_cyberresilience_programme&utm_campaign=cybersecurity&gad_source=1",
    image:
      "https://as2.ftcdn.net/v2/jpg/05/42/10/81/1000_F_542108183_zQ5Bghj8NPjJfEAej9XXlDi0fL68HxEh.jpg",
  },
  {
    title: "Enable Two-Factor Authentication",
    icon: "bi-shield-check",
    category: "Cybersecurity",
    description:
      "2FA adds extra protection by requiring a code or app confirmation when you log in.",
    details: `<h3><i class="bi bi-shield-check me-2"></i>Enable Two-Factor Authentication</h3>
                    <!-- this makes the badge with text and color-->
                      <span class="badge bg-primary mb-3">Cybersecurity</span>

                      <p class="lead">A strong password is good. 2FA is even better. It adds a second layer of protection that blocks attackers—even if they have your password.</p>
                      <!-- the class makes the icon from bootstrap -->
                      <div class="row text-center mb-3">
                      <div class="col-md-4"><i class="bi bi-phone display-5 text-info"></i><p class="mt-2">SMS Code</p></div>
                      <div class="col-md-4"><i class="bi bi-app-indicator display-5 text-success"></i><p class="mt-2">Authenticator App</p></div>
                      <div class="col-md-4"><i class="bi bi-envelope-fill display-5 text-warning"></i><p class="mt-2">Email Verification</p></div>
                      </div>

                      <div class="alert alert-info">
                      🔑 <strong>Use it wherever possible</strong>—email, social media, cloud storage, banks, etc.
                      </div>
                      `,
    link: "https://www.vonage.com/resources/articles/why-2fa-is-critical-for-your-business-now/#:~:text=In%20essence%2C%202FA%20protects%20login,requirements%20like%20HIPAA-security%20compliance.",
    image:
      "https://as2.ftcdn.net/v2/jpg/15/76/07/45/1000_F_1576074534_WNSwKLULuvB6OO66IWwr9mRKX9jkjpmT.jpg",
  },
  {
    title: "Protect Your Personal Information",
    icon: "bi-person-lock",
    category: "Privacy",
    description:
      "Be careful about sharing your name, address, or personal details online.",
    details: `<h3><i class="bi bi-person-lock me-2"></i>Protect Your Personal Information</h3>
                        <!-- this makes the bagde with color too-->
                      <span class="badge bg-warning text-dark mb-3">Privacy</span>

                      <p class="lead">In today’s digital world, your data is gold. Be mindful of what you share, and with whom.</p>
                        <!-- same as the first one but change of color-->
                      <ul class="list-group mb-4">
                      <li class="list-group-item">Avoid sharing your full name, address, or birthdate publicly.</li>
                      <li class="list-group-item">Don’t reuse passwords across platforms.</li>
                      <li class="list-group-item">Review app permissions and browser extensions regularly.</li>
                      </ul>

                      <div class="alert alert-secondary">
                      🕵️ <strong>Remember:</strong> Just because it's online, doesn’t mean it's safe to share.
                      </div>
                      `,
    link: "https://www.imda.gov.sg/about-imda/data-protection/personal-data-protection?utm_source=google&utm_medium=cpc&utm_campaign=2025_alwayson&utm_content=pdp&gad_source=1&gad_campaignid=21530428699&gclid=Cj0KCQjwtMHEBhC-ARIsABua5iSqQwjjGzUmzVml46NM5Ac5uW64Wzz8N-5Ttkzt3fBAEWFx3X_PbUwaArrrEALw_wcB",
    image:
      "https://as1.ftcdn.net/v2/jpg/03/56/16/94/1000_F_356169444_y7HSxYMM1PjWgjKEpeVGCpy4kRhYecdT.jpg",
  },
  {
    title: "Avoid Phishing Scams",
    icon: "bi-envelope-exclamation",
    category: "Cybersecurity",
    description:
      "Don’t click suspicious links or open unknown attachments. Always verify the sender.",
    details: `<h3><i class="bi bi-envelope-exclamation me-2"></i>Avoid Phishing Scams</h3>
                      <span class="badge bg-danger mb-3">Cybersecurity</span>

                      <p class="lead">Phishing emails are getting smarter. Can you spot the fake from the real?</p>
                    
                      <div class="row g-3 mb-3">
                      <div class="col-md-6">
                      <!--this makes the border of the content with color-->
                          <div class="card p-3 border-danger border-2">
                          <!-- this makes the icon X with color-->
                          <h5 class="text-danger"><i class="bi bi-x-circle"></i> Fake Email</h5>
                          <p>“Your account was hacked! Click here to secure it now.”</p>
                          </div>
                      </div>
                      <div class="col-md-6">
                      <!-- this makes the border and color-->
                          <div class="card p-3 border-success border-2">
                          <!-- this makes the tick icon-->
                          <h5 class="text-success"><i class="bi bi-check-circle"></i> Real Email</h5>
                          <p>“We've noticed unusual activity. Please sign in at your usual login page.”</p>
                          </div>
                      </div>
                      </div>

                      <div class="alert alert-danger">
                      🚫 <strong>Never trust emails asking for personal info or passwords!</strong>
                      </div>
                      `,
    link: "https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams",
    image:
      "https://as1.ftcdn.net/v2/jpg/12/30/67/98/1000_F_1230679847_q4hRtu0RuavKxSqkLcB7hxL8X4ciGb8x.jpg",
  },
  {
    title: "Social Media & Mental Health",
    icon: "bi-chat-dots-fill",
    category: "Wellness",
    description:
      "Too much screen time can harm mental health. Balance online and offline life.",
    details: `<h3><i class="bi bi-chat-dots-fill me-2"></i>Social Media & Mental Health</h3>
                      <span class="badge bg-success mb-3">Wellness</span>

                      <p class="lead">Your digital world affects your mental world. Find balance, not burnout.</p>
                        <!-- this makes the icon with the text below it-->
                      <div class="row text-center mb-4">
                      <div class="col-md-3">
                          <i class="bi bi-clock-history display-6 text-muted"></i>
                          <p>Track your screen time</p>
                      </div>
                      <div class="col-md-3">
                          <i class="bi bi-moon-stars display-6 text-primary"></i>
                          <p>Schedule device-free time</p>
                      </div>
                      <div class="col-md-3">
                          <i class="bi bi-people-fill display-6 text-info"></i>
                          <p>Connect in real life</p>
                      </div>
                      <div class="col-md-3">
                          <i class="bi bi-journal-check display-6 text-success"></i>
                          <p>Reflect with a journal</p>
                      </div>
                      </div>

                      <div class="alert alert-success">
                      🌱 <strong>Tip:</strong> Social media is a tool. Use it wisely and on your terms.
                      </div>
                      `,
    link: "https://www.channelnewsasia.com/singapore/youth-depression-anxiety-stress-social-media-body-image-cyberbullying-4617641",
    image:
      "https://as1.ftcdn.net/v2/jpg/13/79/57/44/1000_F_1379574438_fLTZwRo6kZd6p7XBpsFn6FKIALXryCjF.jpg",
  },
];

var dropdownMenu = document.getElementById("dropdownMenu");
var selectedEventContainer = document.getElementById("selectedEventContainer");
var eventDropdown = document.getElementById("eventDropdown");
var currentViewTitle = document.getElementById("currentViewTitle");
// if the current topic is selected it highlights it
function highlightSelected(selectedLi) {
  dropdownMenu
    .querySelectorAll("a")
    .forEach((a) => a.classList.remove("fw-bold", "text-primary"));
  selectedLi.querySelector("a").classList.add("fw-bold", "text-primary");
}
//this makes a list for the dropdown menu and when it is at all topics it shows all the content card but not the detailed one
var allLi = document.createElement("li");
allLi.innerHTML = `<a class="dropdown-item fw-bold text-primary" href="#">All Topics</a>`;
allLi.addEventListener("click", (event) => {
  //this prevents it jumping to the top of the page
  event.preventDefault();
  highlightSelected(allLi);
  displayAllTopics();
  eventDropdown.textContent = "All Topics";
});
dropdownMenu.appendChild(allLi);
//this makes it so that when you click onto the selected topic from the dropdown menu it goes into the detailed card
topics.forEach((topic, index) => {
  var li = document.createElement("li");
  li.innerHTML = `<a class="dropdown-item" href="#">${topic.title}</a>`;
  li.addEventListener("click", (event) => {
    event.preventDefault();
    highlightSelected(li);
    displayTopic(index);
    eventDropdown.textContent = topic.title;
  });

  dropdownMenu.appendChild(li);
});

displayAllTopics();
//this makes the currently viewing: all topics change to the respective topics once clicked
function displayAllTopics() {
  currentViewTitle.textContent = "Currently Viewing: All Topics";
  selectedEventContainer.innerHTML = "";
  // this makes it so that the all the topics is shown and only the topic title, badge, icon, and the description
  topics.forEach((topic, index) => {
    selectedEventContainer.innerHTML += `
                <div class="col-md-6 col-lg-4 mb-4">
                  <div class="card h-100 shadow-lg p-3">
                    <img src="${topic.image}" class="card-img-top mb-3" alt="${
      topic.title
    }" style="height: 250px; object-fit: cover;">
                    <h4><i class="bi ${topic.icon} me-2"></i>${topic.title}</h4>
                    <span class="badge ${
                      topic.category === "Wellness"
                        ? "bg-success"
                        : topic.category === "Privacy"
                        ? "bg-warning text-dark"
                        : "bg-primary"
                    } mb-2">${topic.category}</span>
                    <p>${topic.description}</p>
                    <a
                    href="#"
                    class="btn btn-primary mt-2"
                    onclick="displayTopic(${index}); eventDropdown.textContent = '${
      topic.title
    }'; highlightSelected(dropdownMenu.querySelectorAll('li')[${
      index + 1
    }]); return false;"
                    >
                    Learn More
                    </a>


                  </div>
                </div>
              `;
  });
}
//this displays the individual topics
function displayTopic(index) {
  var topic = topics[index];
  currentViewTitle.textContent = `Currently Viewing: ${topic.title}`;
  //this makes a back btn for all the detailed cards
  const backButtonHTML = `
              <div class="text-end">
                <button
                  onclick="displayAllTopics(); eventDropdown.textContent = 'All Topics'; highlightSelected(dropdownMenu.querySelector('li'));"
                  class="btn btn-outline-secondary mt-4">
                  ← Back to All Topics
                </button>
              </div>
            `;
  // this is a password checker for only the "using strong password"
  // Using Strong Passwords (with embedded password checker)
  if (topic.title === "Using Strong Passwords") {
    selectedEventContainer.innerHTML = `
                <div class="col-12 col-lg-10 mx-auto">
                  <div class="card p-3 shadow">
                  <!--card title shows  -->
                    <h3 class="card-title"><i class="bi ${
                      topic.icon
                    } me-2"></i>${topic.title}</h3>
                    <!-- shows the badge-->
                    <span class="badge ${
                      topic.category === "Wellness"
                        ? "bg-success"
                        : topic.category === "Privacy"
                        ? "bg-warning text-dark"
                        : "bg-primary"
                    } mb-2">${topic.category}</span>
                    <!-- the description of the detailed card appear-->
                    <p class="mt-2">${topic.description}</p>
                    <!--this makes the other images show up besides the main one -->
                    <div class="row mt-3">
                      <div class="col-md-4 mb-3">
                        <img src="${
                          topic.image
                        }" class="img-fluid rounded shadow" alt="${
      topic.title
    }">
                      </div>
                      <div class="col-md-4 mb-3">
                        <img src="${
                          topic.image2
                        }" class="img-fluid rounded shadow" alt="${
      topic.title
    }">
                      </div>
                      <div class="col-md-4 mb-3">
                        <img src="${
                          topic.image3
                        }" class="img-fluid rounded shadow" alt="${
      topic.title
    }">
                      </div>
                    </div>
                    <!-- Password checker section -->
                    <div class="my-4">
                      <h4 class="mb-3">Check Your Password Strength</h4>
                      <div class="card p-4 shadow-sm">
                        <div class="mb-3">
                        <!-- this makes you enter a password-->
                          <label for="userPassword" class="form-label">Enter Your Password</label>
                          <input type="password" class="form-control" id="userPassword" placeholder="Type a password to check" />
                          <!-- this btn makes you copy the password -->
                          <button class="btn btn-outline-secondary my-2" type="button" id="copyPasswordBtn">Copy</button>
                          <div id="passwordHelp" class="form-text">
                            Your password should be at least 8 characters and include uppercase, lowercase, numbers, and symbols.
                          </div>
                        </div>
                        <!-- btn for modal if need help to make a password-->
                        <button type="button" class="btn btn-outline-info mb-3" data-bs-toggle="modal" data-bs-target="#passwordTipsModal">
                          Need help with passwords?
                        </button>
                        <!-- animation for the modal-->
                        <div class="modal fade" id="passwordTipsModal" tabindex="-1" aria-labelledby="passwordTipsLabel" aria-hidden="true">
                          <div class="modal-dialog modal-dialog-centered">
                          <!-- contents of the actual modal-->
                            <div class="modal-content">
                              <div class="modal-header">
                                <h5 class="modal-title" id="passwordTipsLabel">How to Create a Strong Password</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                              </div>
                              <div class="modal-body">
                                <ul>
                                  <li>Use at least 8 characters—longer is stronger.</li>
                                  <li>Mix uppercase, lowercase, numbers, and symbols.</li>
                                  <li>Avoid using personal info like birthdays or names.</li>
                                  <li>Try using a passphrase: something memorable, but hard to guess (e.g., <em>“SunsetsEatPizza$97”</em>).</li>
                                  <li>Use a password manager to keep track of them securely.</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                        <!-- the password strength indicator-->
                        <div class="mb-3">
                          <label class="form-label">Strength Indicator:</label>
                          <div id="strengthFeedback" class="fw-bold text-muted">Waiting for input...</div>
                        </div>
                        <!-- progress bar-->
                        <div class="progress">
                          <div id="strengthBar" class="progress-bar" role="progressbar" style="width: 0%"></div>
                        </div>
                      </div>
                    </div>
                    <!-- back btn-->
                    ${backButtonHTML}
                  </div>
                </div>
              `;
    // password checker js
    // Wait for DOM elements to render
    setTimeout(() => {
      const passwordInput = document.getElementById("userPassword");
      const strengthFeedback = document.getElementById("strengthFeedback");
      const strengthBar = document.getElementById("strengthBar");
      const copyBtn = document.getElementById("copyPasswordBtn");
      //input of the user
      if (passwordInput) {
        passwordInput.addEventListener("input", () => {
          const password = passwordInput.value;
          const result = evaluateStrength(password);

          strengthFeedback.textContent = result.label;
          strengthFeedback.className = `fw-bold ${result.color}`;
          strengthBar.className = `progress-bar bg-${result.bsColor}`;
          strengthBar.style.width = result.percent;
        });
      }
      //copy btn
      if (copyBtn && passwordInput) {
        copyBtn.addEventListener("click", () => {
          if (passwordInput.value.trim() !== "") {
            navigator.clipboard.writeText(passwordInput.value).then(() => {
              copyBtn.textContent = "Copied!";
              setTimeout(() => (copyBtn.textContent = "Copy"), 2000);
            });
          } else {
            copyBtn.textContent = "Empty!";
            setTimeout(() => (copyBtn.textContent = "Copy"), 2000);
          }
        });
      }
      //strength of password checker
      function evaluateStrength(password) {
        let score = 0;
        if (password.length >= 8) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/\d/.test(password)) score++; //this finds if theres any single digits
        if (/[^A-Za-z0-9]/.test(password)) score++;

        switch (score) {
          case 0:
          case 1:
            return {
              label: "Very Weak",
              percent: "10%",
              color: "text-danger",
              bsColor: "danger",
            };
          case 2:
            return {
              label: "Weak",
              percent: "30%",
              color: "text-warning",
              bsColor: "warning",
            };
          case 3:
            return {
              label: "Moderate",
              percent: "60%",
              color: "text-primary",
              bsColor: "primary",
            };
          case 4:
            return {
              label: "Strong",
              percent: "80%",
              color: "text-success",
              bsColor: "success",
            };
          case 5:
            return {
              label: "Very Strong",
              percent: "100%",
              color: "text-success",
              bsColor: "success",
            };
          default:
            return {
              label: "Unknown",
              percent: "0%",
              color: "text-muted",
              bsColor: "secondary",
            };
        }
      }
    }, 50); // short delay to allow DOM rendering
  } else {
    //shows the other contents of the detailed cards
    selectedEventContainer.innerHTML = `
              <div class="col-12">
                <div class="card p-4 shadow-lg" style="max-width: 900px; margin: auto;">
                <!--this show the card title and icon -->
                  <h3 class="card-title"><i class="bi ${topic.icon} me-2"></i>${
      topic.title
    }</h3>
                  <span class="badge ${
                    topic.category === "Wellness"
                      ? "bg-success"
                      : topic.category === "Privacy"
                      ? "bg-warning text-dark"
                      : "bg-primary"
                  } mb-2">${topic.category}</span>
                  <p class="mt-2">${topic.description}</p>
                 <!-- the imgs for the detailed content card-->
                  <div class="text-center my-4">
                    <img src="${
                      topic.image
                    }" class="img-fluid rounded shadow" alt="${
      topic.title
    }" style="max-height: auto; object-fit: cover; width: 100%;">
                  </div>
                    <!-- this the detailed content for the detailed card-->
                  <div class="mt-4">
                    <p>${topic.details || "Add detailed content here..."}</p>
                  </div>
                    <!-- makes the learn more btn which brings the user to another website through a link-->
                  <div class="d-flex gap-2 flex-wrap mt-3">
                    <a href="${
                      topic.link
                    }" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
                      Learn More
                    </a>
                    <!-- makes the back btn -->
                    <button onclick="displayAllTopics(); eventDropdown.textContent = 'All Topics'; highlightSelected(dropdownMenu.querySelector('li'));" class="btn btn-secondary">
                      Back to All Topics
                    </button>
                  </div>
                </div>
              </div>
            `;
  }
}
