console.log("IN");
//function  that returns an array of prime numbers from the input array
function prime(array){
    Prime_array=[];
    array.forEach(element => {
        if(element>1){
            isprime=true;
        for(let num=2;num<=element**(1/2);num++){
            if(element%num==0){
                isprime=false;
            }
        }
        if(isprime){
            Prime_array.push(element);
        }
    }     
    });

    console.log("The prime Array is:",Prime_array.join(", "));
}

prime([1,2,23,5,6,9,49]);

//a function that filters out even numbers and doubles the remaining ones using filter() and map().

function odd_doubled(array){

    const result = array
    .filter(num=>num%2!=0)
    .map(num=>num*2);

    console.log("Odd Doubled:",result);
}
odd_doubled([1,2,3,4,5,6,7,8,9,10]);

//a function  that merges two objects into a new object using the spread operator?

function obj_merge(obj1,obj2){
    Merged_obj={...obj1,...obj2};
    console.log("Function  that merges two objects")
    console.table(Merged_obj);
}
obj1={
    title:"obj1",
    contains:"music",
    type:"mp3",
    size:5
}
obj2={
    name:"obj2",
    content:"photo",
    format:"jpg"
}

obj_merge(obj1,obj2);

//function that calculates the sum of even numbers using filter() and reduce()

function even_sum(array){
    const sum=array
    .filter(num=>num%2==0)
    .reduce((sum,num)=>sum+num,0);
    console.log("Sum of even numbers:",sum);
}

even_sum([1,2,3,4,5,6,7,8,9,70]);

// function that finds the maximum number in an array  Use a for loop to compare each element?

function max_num(array){
    max=array[0];
    for(num of array){
        if(num>max){
            max=num;
        }
    }
    console.log("The largest num in array is ",max);
}
max_num([1,2,3,4,5,6,7,80,9,70]);

//function that returns an array of common elements between two arrays
function common(array1,array2){
    new_array=array1.filter(element=> array2.includes(element));
    console.log("The common elemments are : ",new_array);
}

array1=[1,2,3,4,5,6,7,8,9,10];
array2=[2,4,8,6];
common(array1,array2);