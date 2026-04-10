var container=document.querySelector('#container')
var btn=document.querySelector('#btn')
count=1
btn.addEventListener('click',()=>{
    let pEle1=document.createElement('p')
    pEle1.textContent=`paragraph-${count}`
    container.appendChild(pEle1)
    count+=1

})