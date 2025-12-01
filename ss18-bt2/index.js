console.log('Bài tập 2.1');

let products = [
    { id : 1, name: 'Milk', count: 100 },
    { id : 2, name: 'Orange', count: 100 },
    { id : 3, name: 'Butter', count: 100 }
];

let newEl = { id : 4, name: 'Banana', count: 100 };
products.push(newEl);
console.log(products);

products.splice(1,1);
console.log(products);
products[1].count = 0;
console.log(products[1]);

let index = products.findIndex(item => item.name == "Butter")
let check = products.some( el => el.name == 'Butter');
if(check){
    console.log(products[index]);    
}if(!check){
    console.log("Không có dữ liệu bạn tìm kiếm.");
}

/*.........................................................................*/


console.log('bài 2.2 ');


    //hiển thị dữ liệu ban đầu.
let arr = [
    {name: 'HTML', complete: false },
    {name: 'CSS', complete: false },
    {name: 'Basic of javascript', complete: false },
    {name: 'Node package Manager', complete: false },
    {name: 'Git', complete: false }
]
// arr.forEach((el, index) => {
//     console.log(`${index + 1} . ${el.name}`);
//     console.log(`Complete: ${el.complete}`);
// })
//tạo ô input cho ng dùng nhập R/C/U/D/E.
while (true) {
let input = prompt('Mời bạn nhập vào đây R / C / U / D / E').toLocaleUpperCase().trim();
       // valuedate gtri ng dùng nhập
       // khoảng trắng, chũ cái nhỏ.
// thực hiện chức năng... R.. in ra
// so sánh dữ liệu ng dug nhập
switch (input) {
    case 'R':
        arr.forEach((el, index) => {
            console.log(`${index + 1} . ${el.name}`);
            console.log(`Complete: ${el.complete}`);
        })
        break;
//..chức năng ...C...thêm mới
// khi nhập C thì hthi ô input cho ng dùng nhập khóa học
// tạo object mới với thông tin ng dùng nhập
// thêm thông tin đó vào mảng ban đầu
// hthi lại toàn bộ mảng mới
    case 'C':
        let newName = prompt('Nhập vào đây khóa học Ngôn Ngữ mới');
        // valuedate
        let newArr = {name: newName, complete: false }
        arr.push(newArr);
        arr.forEach((el, index) => {
            console.log(`${index + 1} . ${el.name}`);
            console.log(`Complete: ${el.complete}`);
        })
        break;
//.. chức năng ...U..uplate..
//tạo ra ô input cho ng dùng nhập số. < lenght
// nếu !NaN , số thập phân, và nếu lớn hơn lenght
//gắn lại gtri cho object của mảng
// in lại mảng mới
    case 'U':
        while (true) {
            let uplate = parseInt(Number(prompt('Nhập vào đây số thứ tự vị trí của ngôn ngữ muốn uplate')));
        //valuedate
            if(uplate > 0 && uplate <= arr.length){
                let uplateName = prompt(`Nhập vào ngôn ngữ mới mà bạn muốn thay đổi ở vị trí số ${uplate}`);
        //valuedate
                arr[uplate - 1].name = uplateName;
                let uplateComplete = prompt('Nhập vào trạng thái của ngôn ngữ mới "true or false"').toLocaleLowerCase().trim();
        //valuedate
                arr[uplate - 1].complete = uplateComplete;
                arr.forEach((el, index) => {
                    console.log(`${index + 1} . ${el.name}`);
                    console.log(`Complete: ${el.complete}`);
                })
                break;
            }else{
                alert('Thông tin bạn nhập không chính xác, mời bạn nhập lại');
            }
        }
        break;
// ..chức năg... D.... Xóa
   // hthi mảng
   // tạo ô input cho ng dùng nhập số
   // valuedate
      // nếu NaN , số thập phân, và nếu lớn hơn lenght
      // nếu < lenght thì tạo ô  input n cho ng dùng nhập số
      // let result = confirm để cho ng dùng xác nhận muốn xóa ko 
         // nếu ok thì gắn arr[n] xóa đi
            // hiển thị lại mảng mới
         // nếu là cancel thì hiển thị lại mảng
    case 'D':
        while (true) {
            let deleteInput = parseInt(Number(prompt('Nhập vào vị trí khóa học bạn muốn xóa.')));
            if(deleteInput > 0 && deleteInput <= arr.length){
                arr.splice([deleteInput - 1], 1);
                arr.forEach((el, index) => {
                    console.log(`${index + 1} . ${el.name}`);
                    console.log(`Complete: ${el.complete}`);
                })    
   
                break;
            }
            else{
                alert('Thông tin bạn nhập không chính xác, mời bạn nhập lại');
            }
        }
    break;  
// ...chức năg.. E...
    case 'E':
        let out = false;
        alert('Cảm ơn bạn đã đến với Rikkei Academy')
        break;       
    default:

        break;
}
break;
}





