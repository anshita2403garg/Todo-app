document.addEventListener("DOMContentLoaded",()=>{
    const storedTasks = JSON.parse(localStorage.getItem('tasks'))

    if(storedTasks){
        storedTasks.forEach((task)=>tasks.push(task))
        updatetasklist();
        updatestats();
    }
})
let tasks = [];

const saveTasks=()=>{
    localStorage.setItem('tasks', JSON.stringify(tasks))
}

const addtask = () => {
    const inputtask = document.getElementById("inputtask")
    const text = inputtask.value.trim()
    if (text) {
        tasks.push({ text: text, completed: false })
        inputtask.value = ""
        updatetasklist();
        updatestats();
        saveTasks();
    }
}

const toggleTaskcomplete=(index)=>{
    tasks[index].completed=!tasks[index].completed;
    updatetasklist();
    updatestats();
    saveTasks();
}

const deletetask=(index)=>{
    tasks.splice(index,1);
    updatetasklist();
    updatestats();
    saveTasks();
}

const edittask=(index)=>{
    const inputtask=document.getElementById("inputtask");
    inputtask.value=tasks[index].text;
    
    tasks.splice(index,1);
    updatetasklist();
    updatestats();
    saveTasks();
}

const updatestats=()=>{
    const completetasks=tasks.filter((task)=>task.completed).length;
    const totaltask=tasks.length;
    const progress=(completetasks/totaltask)*100;
    const progressBar=document.getElementById('progress')
    progressBar.style.width=`${progress}%`
    document.getElementById("numbers").innerText=`${completetasks}/${totaltask}`

    if(tasks.length && completetasks===totaltask){
        blaskconfetti();
    }
}
const updatetasklist = () => {
    const tasklist = document.getElementById("tasklist")
    tasklist.innerHTML = ""

    tasks.forEach((task, index) => {
        const listitem = document.createElement("li")
        listitem.innerHTML = `
            <div class="flex justify-between items-center bg-[#A2AADB] border border-white/10 rounded-2xl px-3 py-4 mb-3 shadow-md">
                <div ${task.completed ? "completed" : ""} class="flex gap-3 items-center">
                    <input 
                        type="checkbox" 
                        ${task.completed ? "checked" : ""} 
                        class="w-5 h-5 cursor-pointer accent-[#4B5563]" 
                    />
                    <p class="${task.completed ? 'line-through text-gray-600' : 'text-gray-900'} text-lg">
                        ${task.text}
                    </p>
                </div>
                <div class="flex gap-4 items-center text-xl text-gray-700">
                    <i 
                        class="fa-solid fa-pen-to-square hover:text-blue-500 transition duration-150 cursor-pointer" 
                        onclick="edittask(${index})">
                    </i>
                    <i 
                        class="fa-solid fa-trash hover:text-red-500 transition duration-150 cursor-pointer" 
                        onClick="deletetask(${index})">
                    </i>
                </div>
            </div>
        `;
        listitem.addEventListener("change", () => toggleTaskcomplete(index))
        tasklist.append(listitem)
    });
};

document.getElementById("submit").addEventListener("click", function (e) {
    e.preventDefault();
    addtask();
});

const blaskconfetti=()=>{
    const count = 200,
  defaults = {
    origin: { y: 0.7 },
  };

function fire(particleRatio, opts) {
  confetti(
    Object.assign({}, defaults, opts, {
      particleCount: Math.floor(count * particleRatio),
    })
  );
}

fire(0.25, {
  spread: 26,
  startVelocity: 55,
});

fire(0.2, {
  spread: 60,
});

fire(0.35, {
  spread: 100,
  decay: 0.91,
  scalar: 0.8,
});

fire(0.1, {
  spread: 120,
  startVelocity: 25,
  decay: 0.92,
  scalar: 1.2,
});

fire(0.1, {
  spread: 120,
  startVelocity: 45,
});
}