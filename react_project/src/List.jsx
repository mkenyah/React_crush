
function List(){


    const fruits =[
        
         {id:1, name:"Apple" ,  calories:95 },
         {id:2, name:"Banana", calories:105 },
         {id:3, name:"Mango" , calories:165 },
         {id:4, name:"Orange", calories:150 },
        
        ];

        //Alphabetical Ordering

    // fruits.sort((a,b) => a.name.localeCompare(b.name));

    //Revrse Alphabetical Ordering
    fruits.sort((a,b) => b.name.localeCompare(a.name));

    const listItems = fruits.map((fruit) => (
    <li key={fruit.id}>
      {fruit.name}: &nbsp; <b>{fruit.calories}</b>
    </li>
    ));

    return(
        <ol className="fruits">{listItems}</ol>
    );


}

export default List