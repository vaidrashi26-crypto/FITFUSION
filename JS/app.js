const PROFILE_KEY = "fitfusion-profile-v2";

const goalDetails = {
    general: {
        title: "Feel fitter & build a habit",
        intro: "A balanced mix of enjoyable movement, basic strength, and recovery can help make activity a regular part of your week.",
        workouts: [
            ["Brisk walk", "A comfortable outdoor or indoor walk to gently raise your heart rate.", "Builds everyday stamina and is easy to adapt to your pace."],
            ["Bodyweight basics", "Try chair squats, wall push-ups, and glute bridges with controlled movements.", "Practices useful full-body strength without special equipment."],
            ["Gentle mobility", "Move through comfortable shoulder, hip, and ankle mobility exercises.", "Can help you feel less stiff and move more comfortably."],
            ["Easy cycling", "Ride at a relaxed pace on a stationary or outdoor bike.", "Offers low-impact cardiovascular movement."],
            ["Dance break", "Put on a few favorite songs and move in a way that feels fun.", "Makes it easier to enjoy movement and get your body moving."],
            ["Stretch & reset", "Try gentle stretches and relaxed breathing after a light warm-up.", "Supports relaxation and comfortable range of motion."]
        ]
    },
    strength: {
        title: "Build strength",
        intro: "Strength suggestions emphasize controlled movements and recovery. Start with a manageable version and build gradually.",
        workouts: [
            ["Lower-body basics", "Practice chair squats, glute bridges, and supported calf raises.", "Builds foundational leg and hip strength for everyday tasks."],
            ["Upper-body basics", "Try wall push-ups and light rows using a safe resistance band if available.", "Practices pushing and pulling patterns with adjustable effort."],
            ["Full-body circuit", "Move through a few familiar bodyweight exercises, resting between rounds.", "Works several muscle groups in one simple session."],
            ["Core stability", "Try dead bugs or bird-dogs slowly, stopping if your back feels uncomfortable.", "Practices balance and trunk control."],
            ["Strength & mobility", "Pair light strength movements with comfortable mobility work.", "Combines muscle practice with easy movement between sets."],
            ["Recovery walk", "Take an easy walk on a non-strength day.", "Keeps you moving while giving working muscles time to recover."]
        ]
    },
    endurance: {
        title: "Improve endurance",
        intro: "Endurance ideas use manageable cardio and gradual progression. Choose a pace where you can still speak in short sentences.",
        workouts: [
            ["Steady walk", "Walk at a purposeful but comfortable pace, adjusting the duration to your level.", "Practices sustained aerobic movement."],
            ["Walk intervals", "Alternate a few minutes of comfortable walking with a slightly quicker pace.", "Introduces gentle changes in effort without an all-out sprint."],
            ["Easy cycling", "Cycle at a relaxed, steady pace on a stationary or outdoor bike.", "Builds cardio capacity with lower impact on joints."],
            ["Swim or water walk", "Choose relaxed laps or water walking if you have safe pool access.", "Provides low-impact full-body movement."],
            ["Dance cardio", "Follow a simple dance routine and take breaks whenever needed.", "Combines rhythmic movement with aerobic activity."],
            ["Recovery movement", "Try an easy walk and a few minutes of gentle stretching.", "Balances training with lighter movement and recovery."]
        ]
    },
    flexibility: {
        title: "Improve flexibility & mobility",
        intro: "Mobility ideas focus on gentle, pain-free movement. Move slowly and avoid forcing stretches or bouncing.",
        workouts: [
            ["Full-body mobility", "Move gently through shoulder rolls, cat-cow, and comfortable hip circles.", "Practices controlled movement through comfortable ranges."],
            ["Gentle yoga flow", "Try a beginner-friendly sequence with options to pause or modify.", "Combines balance, mobility, and mindful movement."],
            ["Hip & ankle mobility", "Practice supported ankle rocks and easy hip movements.", "Can support comfortable movement for walking and daily activities."],
            ["Upper-body stretch", "Try gentle chest, shoulder, and upper-back stretches without forcing range.", "May help ease everyday upper-body stiffness."],
            ["Balance practice", "Stand near a stable support and practice comfortable weight shifts.", "Practices balance and body awareness."],
            ["Relaxed stretch reset", "Choose a few comfortable stretches and breathe slowly.", "Offers a calm way to wind down and move gently."]
        ]
    },
    weight: {
        title: "Support weight management",
        intro: "These movement ideas support general activity and wellbeing. Exercise alone does not determine weight, and no specific body size is a fitness requirement.",
        workouts: [
            ["Brisk walk", "Choose a route and pace that feel energizing but sustainable.", "Adds accessible aerobic movement to your day."],
            ["Low-impact cardio", "Try cycling, water movement, or a low-impact follow-along routine.", "Raises activity while allowing you to choose a comfortable option."],
            ["Full-body strength", "Practice manageable squats, wall push-ups, and glute bridges.", "Builds strength that supports everyday movement."],
            ["Dance session", "Move to music you enjoy and take breaks when needed.", "Makes cardio more enjoyable and easy to personalize."],
            ["Outdoor activity", "Take a walk in a park or choose another activity you like.", "Connects regular movement with time outdoors."],
            ["Gentle recovery", "Try light stretching or an easy walk.", "Supports a sustainable routine by making room for recovery."]
        ]
    }
};

const FOOD_DATA = [
    { name: "Cooked white rice", calories: 130, protein: 2.7, carbs: 28.2, fat: 0.3, fiber: 0.4 },
    { name: "Cooked brown rice", calories: 123, protein: 2.7, carbs: 25.6, fat: 1, fiber: 1.6 },
    { name: "Cooked lentils", calories: 116, protein: 9, carbs: 20.1, fat: 0.4, fiber: 7.9 },
    { name: "Cooked chickpeas", calories: 164, protein: 8.9, carbs: 27.4, fat: 2.6, fiber: 7.6 },
    { name: "Cooked chicken breast", calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0 },
    { name: "Firm tofu", calories: 144, protein: 17.3, carbs: 2.8, fat: 8.7, fiber: 2.3 },
    { name: "Boiled egg", calories: 155, protein: 12.6, carbs: 1.1, fat: 10.6, fiber: 0 },
    { name: "Rolled oats, dry", calories: 379, protein: 13.2, carbs: 67.7, fat: 6.5, fiber: 10.1 },
    { name: "Banana", calories: 89, protein: 1.1, carbs: 22.8, fat: 0.3, fiber: 2.6 },
    { name: "Apple with skin", calories: 52, protein: 0.3, carbs: 13.8, fat: 0.2, fiber: 2.4 },
    { name: "Broccoli, cooked", calories: 35, protein: 2.4, carbs: 7.2, fat: 0.4, fiber: 3.3 },
    { name: "Avocado", calories: 160, protein: 2, carbs: 8.5, fat: 14.7, fiber: 6.7 },
    { name: "Plain whole-milk yogurt", calories: 61, protein: 3.5, carbs: 4.7, fat: 3.3, fiber: 0 }
];

function calculateAge(birthday) {
    const birthDate = new Date(birthday + "T00:00:00");
    if (Number.isNaN(birthDate.getTime())) return null;

    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const birthdayHasPassed =
        today.getMonth() > birthDate.getMonth() ||
        (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());
    if (!birthdayHasPassed) age -= 1;
    return age;
}

function getProfile() {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;

    const profile = JSON.parse(raw);
    if (
        !profile ||
        typeof profile.name !== "string" ||
        !profile.name.trim() ||
        calculateAge(profile.birthday) < 13 ||
        calculateAge(profile.birthday) > 100 ||
        !Number.isFinite(profile.heightCm) ||
        profile.heightCm < 80 ||
        profile.heightCm > 250 ||
        !Number.isFinite(profile.weightKg) ||
        profile.weightKg < 20 ||
        profile.weightKg > 400 ||
        !goalDetails[profile.goal] ||
        !Number.isInteger(profile.days) ||
        profile.days < 2 ||
        profile.days > 6 ||
        !["morning", "evening", "either"].includes(profile.time)
    ) {
        throw new Error("Saved profile is incomplete or invalid.");
    }
    return profile;
}

function setHeightFields(unit) {
    const groups = {
        cm: document.querySelector("#height-cm-field"),
        ft: document.querySelector("#height-ft-field"),
        in: document.querySelector("#height-in-field")
    };

    Object.keys(groups).forEach(function (key) {
        const active = key === unit;
        groups[key].hidden = !active;
        groups[key].querySelectorAll("input").forEach(function (input) {
            input.disabled = !active;
            input.required = active;
        });
    });
}

function updateAgeDisplay() {
    const birthday = document.querySelector("#birthday");
    const ageDisplay = document.querySelector("#age-display");
    const age = calculateAge(birthday.value);
    ageDisplay.value = age === null ? "" : age + (age === 1 ? " year" : " years");
}

function heightAsCentimeters(formData) {
    const unit = String(formData.get("heightUnit"));
    if (unit === "cm") return Number(formData.get("heightCm"));
    if (unit === "in") return Number(formData.get("heightInches")) * 2.54;
    return (Number(formData.get("heightFt")) * 12 + Number(formData.get("heightIn"))) * 2.54;
}

function showSignupError(message) {
    const error = document.querySelector("#form-error");
    error.textContent = message;
    error.hidden = false;
}

function startSignupPage() {
    const form = document.querySelector("#profile-form");
    const birthday = document.querySelector("#birthday");
    const heightUnit = document.querySelector("#height-unit");
    const weightInput = document.querySelector("#weight");
    const weightUnit = document.querySelector("#weight-unit");
    const now = new Date();
    const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    birthday.max = today;

    birthday.addEventListener("input", updateAgeDisplay);
    heightUnit.addEventListener("change", function () {
        setHeightFields(heightUnit.value);
    });
    weightUnit.addEventListener("change", function () {
        weightInput.min = weightUnit.value === "lb" ? "44.1" : "20";
        weightInput.max = weightUnit.value === "lb" ? "880" : "400";
    });
    setHeightFields(heightUnit.value);

    try {
        const savedProfile = getProfile();
        if (savedProfile) {
            form.elements.name.value = savedProfile.name;
            birthday.value = savedProfile.birthday;
            updateAgeDisplay();
            form.elements.heightUnit.value = savedProfile.heightUnit;
            setHeightFields(savedProfile.heightUnit);
            if (savedProfile.heightUnit === "ft") {
                form.elements.heightFt.value = savedProfile.heightFt;
                form.elements.heightIn.value = savedProfile.heightIn;
            } else if (savedProfile.heightUnit === "in") {
                form.elements.heightInches.value = savedProfile.heightInches;
            } else {
                form.elements.heightCm.value = savedProfile.heightInput;
            }
            form.elements.weight.value = savedProfile.weightInput;
            form.elements.weightUnit.value = savedProfile.weightUnit;
            weightInput.min = savedProfile.weightUnit === "lb" ? "44.1" : "20";
            weightInput.max = savedProfile.weightUnit === "lb" ? "880" : "400";
            form.elements.goal.value = savedProfile.goal;
            form.elements.days.value = String(savedProfile.days);
            form.elements.time.value = savedProfile.time;
            form.elements.experience.value = savedProfile.experience;
        }
    } catch (error) {
        showSignupError("Your saved profile couldn't be read. Please enter your details again.");
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const error = document.querySelector("#form-error");
        error.hidden = true;
        if (!form.reportValidity()) return;

        const data = new FormData(form);
        const birthdayValue = String(data.get("birthday"));
        const age = calculateAge(birthdayValue);
        if (age === null || age < 13 || age > 100) {
            showSignupError("Please enter a valid birthday. This demo is intended for people aged 13 to 100.");
            return;
        }

        const heightCm = heightAsCentimeters(data);
        const enteredWeight = Number(data.get("weight"));
        const weightUnit = String(data.get("weightUnit"));
        const weightKg = weightUnit === "lb" ? enteredWeight / 2.2046226218 : enteredWeight;
        const goal = String(data.get("goal"));
        const time = String(data.get("time"));
        const days = Number(data.get("days"));
        const experience = String(data.get("experience"));

        if (
            !Number.isFinite(heightCm) || heightCm < 80 || heightCm > 250 ||
            !Number.isFinite(weightKg) || weightKg < 20 || weightKg > 400 ||
            !goalDetails[goal] ||
            !["morning", "evening", "either"].includes(time) ||
            !["beginner", "intermediate", "experienced"].includes(experience)
        ) {
            showSignupError("Please check your height and weight are within the supported ranges.");
            return;
        }

        const profile = {
            name: String(data.get("name")).trim(),
            birthday: birthdayValue,
            heightCm: heightCm,
            heightUnit: String(data.get("heightUnit")),
            heightInput: Number(data.get("heightCm")) || null,
            heightFt: Number(data.get("heightFt")) || null,
            heightIn: Number(data.get("heightIn")) || 0,
            heightInches: Number(data.get("heightInches")) || null,
            weightKg: weightKg,
            weightInput: enteredWeight,
            weightUnit: weightUnit,
            goal: goal,
            days: days,
            time: time,
            experience: experience
        };

        if (!profile.name) {
            showSignupError("Please enter your name.");
            return;
        }

        try {
            localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
        } catch (storageError) {
            showSignupError("Your browser couldn't save this profile. Check your privacy settings and try again.");
            return;
        }

        window.location.href = "dashboard.html";
    });
}

function bmiCategory(bmi) {
    if (bmi < 18.5) return { label: "Underweight range", className: "underweight" };
    if (bmi < 25) return { label: "Healthy weight range", className: "healthy" };
    if (bmi < 30) return { label: "Overweight range", className: "overweight" };
    if (bmi < 35) return { label: "Obesity class 1 range", className: "obesity" };
    if (bmi < 40) return { label: "Obesity class 2 range", className: "obesity" };
    return { label: "Obesity class 3 range", className: "obesity" };
}

function bmiGuidance(bmi) {
    if (bmi < 18.5) {
        return "This is below the common adult screening range. BMI alone cannot determine health; if you have concerns or unexpected weight changes, consider speaking with a healthcare professional.";
    }
    if (bmi < 25) {
        return "This falls within the common adult screening range. Keep focusing on habits that support your overall wellbeing; BMI alone cannot confirm health or rule out concerns.";
    }
    if (bmi < 30) {
        return "This is above the common adult screening range. BMI is not a diagnosis; a healthcare professional can interpret it alongside other health measures and your circumstances.";
    }
    return "This falls in a higher adult BMI screening category. It is not a diagnosis or a complete measure of health; a healthcare professional can help put it in context.";
}

function renderBmi(heightCm, weightKg, age) {
    const heightMeters = heightCm / 100;
    const bmi = weightKg / (heightMeters * heightMeters);
    const value = document.querySelector("#bmi-value");
    const category = document.querySelector("#bmi-category");
    const note = document.querySelector("#bmi-note");
    const reference = document.querySelector("#bmi-reference");

    value.textContent = bmi.toFixed(1);
    category.className = "bmi-category";

    if (age < 20) {
        category.textContent = "Adult categories don't apply";
        category.classList.add("not-classified");
        note.textContent = "For people aged 2–19, BMI is interpreted using age- and sex-specific percentiles. This demo shows the BMI value only; ask a healthcare professional for age-appropriate interpretation.";
        reference.textContent = "";
        return;
    }

    const classification = bmiCategory(bmi);
    category.textContent = classification.label;
    category.classList.add(classification.className);
    note.textContent = bmiGuidance(bmi);

    const lowerReferenceKg = 18.5 * heightMeters * heightMeters;
    const upperReferenceKg = 24.9 * heightMeters * heightMeters;
    reference.textContent =
        "At " + heightCm.toFixed(1) + " cm, BMI 18.5–24.9 corresponds to about " +
        lowerReferenceKg.toFixed(1) + "–" + upperReferenceKg.toFixed(1) +
        " kg. This is a screening reference range, not a personal weight target.";
}

function setupMealCalculator() {
    const form = document.querySelector("#food-form");
    const foodInput = document.querySelector("#food-item");
    const foodOptions = document.querySelector("#food-options");
    const mealItems = document.querySelector("#meal-items");
    const error = document.querySelector("#food-error");
    const ingredients = [];

    FOOD_DATA.forEach(function (food) {
        const option = document.createElement("option");
        option.value = food.name;
        foodOptions.append(option);
    });

    function renderMeal() {
        const totals = ingredients.reduce(function (sum, item) {
            const ratio = item.grams / 100;
            const food = FOOD_DATA[item.foodIndex];
            sum.calories += food.calories * ratio;
            sum.protein += food.protein * ratio;
            sum.carbs += food.carbs * ratio;
            sum.fat += food.fat * ratio;
            sum.fiber += food.fiber * ratio;
            return sum;
        }, { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 });

        mealItems.replaceChildren();
        ingredients.forEach(function (item, index) {
            const row = document.createElement("li");
            const label = document.createElement("span");
            label.textContent = FOOD_DATA[item.foodIndex].name + " · " + item.grams + " g";
            const remove = document.createElement("button");
            remove.type = "button";
            remove.className = "text-button";
            remove.textContent = "Remove";
            remove.setAttribute("aria-label", "Remove " + FOOD_DATA[item.foodIndex].name);
            remove.addEventListener("click", function () {
                ingredients.splice(index, 1);
                renderMeal();
            });
            row.append(label, remove);
            mealItems.append(row);
        });

        document.querySelector("#meal-energy").textContent = Math.round(totals.calories) + " kcal";
        document.querySelector("#meal-protein").textContent = totals.protein.toFixed(1) + " g";
        document.querySelector("#meal-carbs").textContent = totals.carbs.toFixed(1) + " g";
        document.querySelector("#meal-fat").textContent = totals.fat.toFixed(1) + " g";
        document.querySelector("#meal-fiber").textContent = totals.fiber.toFixed(1) + " g";
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        error.hidden = true;
        if (!form.reportValidity()) return;

        const foodName = foodInput.value.trim().toLocaleLowerCase();
        const foodIndex = FOOD_DATA.findIndex(function (food) {
            return food.name.toLocaleLowerCase() === foodName;
        });
        if (foodIndex === -1) {
            error.textContent = "Choose an ingredient from the suggestions so the estimate uses a known food entry.";
            error.hidden = false;
            return;
        }

        ingredients.push({
            foodIndex: foodIndex,
            grams: Number(form.elements.grams.value)
        });
        form.reset();
        renderMeal();
        foodInput.focus();
    });

    document.querySelector("#clear-meal").addEventListener("click", function () {
        ingredients.length = 0;
        error.hidden = true;
        renderMeal();
    });

    renderMeal();
}

function renderExercises(profile) {
    const goal = goalDetails[profile.goal];
    const exerciseList = document.querySelector("#exercise-list");
    const timeLabel = profile.time === "either" ? "Morning or evening" :
        profile.time.charAt(0).toUpperCase() + profile.time.slice(1);
    const sessions = goal.workouts.slice(0, profile.days);

    document.querySelector("#exercise-intro").textContent = goal.intro;
    document.querySelector("#schedule-pill").textContent =
        profile.days + " days / week · " + timeLabel;
    exerciseList.replaceChildren();

    sessions.forEach(function (session, index) {
        const card = document.createElement("article");
        card.className = "exercise-card";

        const top = document.createElement("div");
        top.className = "exercise-card-top";
        const number = document.createElement("span");
        number.className = "exercise-number";
        number.textContent = String(index + 1).padStart(2, "0");
        top.append(number);

        const title = document.createElement("h3");
        title.textContent = session[0];
        const description = document.createElement("p");
        description.textContent = session[1];
        const benefit = document.createElement("p");
        benefit.className = "exercise-benefit";
        benefit.textContent = session[2];
        card.append(top, title, description, benefit);
        exerciseList.append(card);
    });
}

function startDashboardPage() {
    let profile;
    try {
        profile = getProfile();
    } catch (error) {
        profile = null;
    }

    if (!profile) {
        window.location.replace("signup.html");
        return;
    }

    const age = calculateAge(profile.birthday);
    const goal = goalDetails[profile.goal];
    document.querySelector("#welcome-name").textContent = profile.name;
    document.querySelector("#welcome-summary").textContent =
        "You’re " + age + " and working toward " + goal.title.toLowerCase() + ". Here are a few ideas to help you keep moving at your pace.";
    document.querySelector("#summary-goal").textContent = goal.title;
    document.querySelector("#summary-details").textContent =
        profile.days + " days a week · " +
        profile.experience.charAt(0).toUpperCase() + profile.experience.slice(1);
    document.querySelector("#bmi-height").value = profile.heightCm.toFixed(1);
    document.querySelector("#bmi-weight").value = profile.weightKg.toFixed(1);
    renderExercises(profile);
    setupDashboardTabs();
    setupMealCalculator();

    document.querySelector("#bmi-form").addEventListener("submit", function (event) {
        event.preventDefault();
        const form = event.currentTarget;
        if (!form.reportValidity()) return;

        const height = Number(form.elements.height.value);
        const weight = Number(form.elements.weight.value);
        if (!Number.isFinite(height) || height < 80 || height > 250 ||
            !Number.isFinite(weight) || weight < 20 || weight > 400) {
            return;
        }

        const ageNow = calculateAge(profile.birthday);
        renderBmi(height, weight, ageNow);
    });

    document.querySelector("#reset-profile").addEventListener("click", function (event) {
        event.preventDefault();
        localStorage.removeItem(PROFILE_KEY);
        window.location.href = "signup.html";
    });
}

function setupDashboardTabs() {
    const tabs = Array.from(document.querySelectorAll(".dashboard-tabs [role='tab']"));
    const panels = Array.from(document.querySelectorAll(".dashboard-main [role='tabpanel']"));
    const panelIds = new Set(panels.map(function (panel) {
        return panel.id;
    }));

    function activateTab(panelId) {
        const selectedPanel = panelIds.has(panelId) ? panelId : "bmi-section";
        panels.forEach(function (panel) {
            panel.hidden = panel.id !== selectedPanel;
        });
        tabs.forEach(function (tab) {
            const selected = tab.getAttribute("aria-controls") === selectedPanel;
            tab.setAttribute("aria-selected", String(selected));
            tab.tabIndex = selected ? 0 : -1;
        });
    }

    function syncTabToLocation() {
        activateTab(window.location.hash.slice(1));
    }

    tabs.forEach(function (tab, index) {
        tab.addEventListener("click", function () {
            activateTab(tab.getAttribute("aria-controls"));
        });
        tab.addEventListener("keydown", function (event) {
            let nextIndex = index;
            if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
            else if (event.key === "ArrowLeft") nextIndex = (index + tabs.length - 1) % tabs.length;
            else if (event.key === "Home") nextIndex = 0;
            else if (event.key === "End") nextIndex = tabs.length - 1;
            else return;

            event.preventDefault();
            const nextTab = tabs[nextIndex];
            const panelId = nextTab.getAttribute("aria-controls");
            activateTab(panelId);
            nextTab.focus();
            window.history.pushState(null, "", "#" + panelId);
        });
    });
    window.addEventListener("hashchange", syncTabToLocation);
    window.addEventListener("popstate", syncTabToLocation);
    syncTabToLocation();
}

if (document.body.dataset.page === "signup") {
    startSignupPage();
} else if (document.body.dataset.page === "dashboard") {
    startDashboardPage();
}
