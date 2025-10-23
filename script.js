const container=document.querySelector('#container');
const gridbtn=document.querySelector('#gridbtn');

function randomRGB(){
    return`rgb(${Math.floor(Math.random()*256)}, ${Math.floor(Math.random()*256)}, ${Math.floor(Math.random()*256)})`;
}

function createGrid(size){
    container.innerHTML='';
    container.style.setProperty('--size', size);
    for(let i=0;i<size*size;i++){
        const square=document.createElement('div');
        square.classList.add('square');
        square.dataset.hoverCount=0;
        square.addEventListener('mouseover',()=>{
            let count=parseInt(square.dataset.hoverCount);
            if(count<10){
                count++;
                square.dataset.hoverCount=count;
                square.style.backgroundColor=`rgba(0,0,0,${count*0.1})`;
            }
        });
        container.appendChild(square);
    }
}



gridbtn.addEventListener('click',()=>{
    let newSize=prompt("Enter new grid size (1-100):");
    newSize=parseInt(newSize);
    if(isNaN(newSize) || newSize<1 || newSize>100){
        alert('Please enter a number between 1 and 100.');
        return;
    }
    createGrid(newSize);
});

createGrid(16);