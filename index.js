document.addEventListener("DOMContentLoaded", () => {
    const formTitle = document.getElementById('formTitle');

    const studentForm = document.getElementById("studentForm");
    const tableBody = document.getElementById("tablebody");
    const nameInput = studentForm.querySelector("input[placeholder='Name']");
    const studentIDInput = studentForm.querySelector("input[placeholder='Student ID']");
    const emailIDInput = studentForm.querySelector("input[placeholder='email']");
    const cellInput = studentForm.querySelector("input[placeholder='Cell']");
    const addButton = document.querySelector("button");

    let students = [];
    //loading students to localstorage
    function loadStudents() {
        const storedstudents = localStorage.getItem('students');
        if (storedstudents) {
            students = JSON.parse(storedstudents);
            renderTable();
        }
    }
    //saving students to local storage
    function saveStudents() {
        localStorage.setItem('students', JSON.stringify(students));
    }


    //Input Validation
    function validateInputs() {
        const name = nameInput.value.trim();
        const studentID = studentIDInput.value.trim();
        const email = emailIDInput.value.trim();
        const cell = cellInput.value.trim();

        // Check for empty fields
        if (name === '' || studentID === '' || email === '' || cell === '') {
            // Replaced alert with a message in the console as alerts are not visible in the preview environment
            alert('All fields must be filled out.');
            return false;
        }

        //check for valid characters
        if (!/^[a-zA-Z\s]+$/.test(name)) {
            alert("Name should only contain characters and spaces ")
            return false;
        }

        //check for Valid Numbers
        if (!/^\d+$/.test(studentID)) {
            alert(" student ID should be a Number");
            return false;
        }

        //check for valid email
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("please enter valid email address");
            return false;
        }

        //check for valid Phone Numbers
        if (!/^\d{10,}$/.test(cell)) {
            alert("only numbers are valid and should be 10 digits");
            return false;
        }
        return { name, studentID, email, cell };
    }

    // Render the student table
    function renderTable() {
        tableBody.innerHTML = '';
        students.forEach((student, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="border border-black px-4 py-2">${student.name}</td>
                <td class="border border-black px-4 py-2">${student.studentID}</td>
                <td class="border border-black px-4 py-2">${student.email}</td>
                <td class="border border-black px-4 py-2">${student.cell}</td>
                <td class="border border-black px-4 py-2">
                <div class="p-2 flex gap-2">
                <button class="bg-blue-500 text-white px-3 py-1 rounded edit-btn" data-index="${index}">
                    <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                
                    <button class=" bg-red-500 text-white px-3 py-1 rounded delete-btn" data-index="${index}"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    //reset button
    function resetForm() {
        studentForm.reset();
        addButton.textContent = 'ADD';
        formTitle.textContent = 'Register Student';
        addButton.innerHTML = 'ADD <i class="fa-solid fa-user-plus"></i>';
        editingIndex = -1;
    }

    // Add student
    addButton.addEventListener('click', (e) => {
        e.preventDefault();
        const validatedData = validateInputs();

        if (validatedData) {
            if (editingIndex === -1) {
                students.push(validatedData);

            } else {
                students[editingIndex] = validatedData;
                resetForm();
            }
            saveStudents();
            renderTable();
            studentForm.reset();
        }
    });

    let editingIndex = -1; // add this near the top of your DOMContentLoaded callback

    // Handle button clicks on the table (edit and delete)
    tableBody.addEventListener('click', (e) => {
        const targetbtn = e.target.closest('button');
        if (!targetbtn) return;

        const index = targetbtn.getAttribute('data-index');
        if (targetbtn.classList.contains('delete-btn')) {
            if (confirm('are you sure to delete this ?')) {
                students.splice(index, 1);
                saveStudents();
                renderTable();
            }
        } else if (targetbtn.classList.contains('edit-btn')) {
            editingIndex = parseInt(index);
            const studentToEdit = students[editingIndex];
            nameInput.value = studentToEdit.name;
            studentIDInput.value = studentToEdit.studentID;
            emailIDInput.value = studentToEdit.email;
            cellInput.value = studentToEdit.cell;

            // Change button to "Update"
            addButton.innerHTML = 'UPDATE <i class="fa-solid fa-sync-alt"></i>';
            formTitle.textContent = 'Edit Student';

            //whenever edit button clciked it goes to student form
            studentForm.scrollIntoView({behavior:'smooth',block:'start'});

            window.scrollTo({
                top:studentForm.offsetTop - 50,
                behavior:"smooth"
            });
        }
    });

    // Add a vertical scrollbar if the content exceeds a certain height
    function setScrollbar() {
        const tableHeight = tableBody.offsetHeight;
        if (tableHeight > 300) { // Set a max height for the table
            const tableDiv = document.querySelector('div.w-[55%]'); // Select the div that contains the table
            if (tableDiv) {
                tableDiv.style.maxHeight = '300px';
                tableDiv.style.overflowY = 'auto';
            }
        }
    }

    // Call this function after the table render
    window.addEventListener('load', () => {
        loadStudents();
        setScrollbar();
    });

    // Re-check scrollbar on window resize
    window.addEventListener('resize', setScrollbar);

    // Initial load
    loadStudents();

});