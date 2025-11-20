const button=document.querySelectorAll('.button');
const body=document.querySelector('body');

button.forEach(function(button){
    console.log(button);
    button.addEventListener('click',function(e){
        console.log(e);
        console.log(e.target);

        if(e.target.id ==='grey'){
          body.style.backgroundColor = e.target.id;
        }
        if(e.target.id ==='white'){
          body.style.backgroundColor = e.target.id;
        }
        if(e.target.id ==='blue'){
          body.style.backgroundColor = e.target.id;
        }
        if(e.target.id ==='yellow'){
          body.style.backgroundColor = e.target.id;
        }
    });
});
    

       /// Methode 2 ///

    /* switch (e.target.id) {
          case 'grey':
          case 'white':
          case 'blue':
          case 'yellow':

          body.style.backgroundColor= e.target.id;  
            break;
        }  */ 

      /// Methode 3 ///
        
      /*  const colors=['grey','whie','blue','yellow']

         if(colors.includes(e.target)){
          body.style.backgroundColor=e.target.id;
         }  */  