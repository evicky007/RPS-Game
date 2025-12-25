let score=JSON.parse(localStorage.getItem('constScore'));
       //  || {
                //   Ties:0,
                //   loses:0,
                //   wins:0
               //  };
     /* 
     if(!score)
     {
          score ={
                 Ties:0,
                 loses:0,
                 wins:0
          }
        
     }*/
             core();
     function reset()
     {
            score.Ties=0;
            score.loses=0;
            score.wins=0; 
            //localStorage.removeItem('constScore');  
            localStorage.setItem('constScore',JSON.stringify(score));
            core();
     }        
      
           
     function gameplay(playermove)
     {
      let result='';
      const  computer=pickingbyComputer();
     pickingbyComputer();

     if(playermove === 'Rock')
    {
      if(computer==='Rock')
      {
        result='Tie';

      }
      else if(computer==='Scissors')
      {
        result='You win';
      }
      else if(computer==='Paper')
      {
        result='You lose';
    }
  }
     else if(playermove === 'Paper')
     {
          if(computer==='Rock')
        {
          result='You win';

        }
        else if(computer==='Scissors')
        {
          result='You lose';
        }
        else if(computer==='Paper')
        {
          result='Tie';
        }
     }
     else if(playermove ==='Scissors')
     {
          if(computer==='Rock')
        {
          result='You lose';

        }
        else if(computer==='Scissors')
        {  
          result='Tie';
        }
        else if(computer==='Paper')
        {
          result='You win';
        }
     }
       if(result==='You win')
       {
         score.wins+=1;
       }
       else if(result==='You lose')
       {
         score.loses+=1;

       }
       else if(result==='Tie')
       {
        score.Ties+=1;
       }
      localStorage.setItem('constScore',JSON.stringify(score));
       
        document.querySelector('.gameResult').
         innerHTML = result;
     
        document.querySelector('.gameMove').
         innerHTML = `You <img src="${playermove}-emoji.png" class="emojin"> 
         <img src="${computer}-emoji.png" class="emojin"> Computer`;
    
         core();
    /* 
      alert(`You picked ${playermove}. Computer picked ${computer}. ${result}.
Wins:${score.wins},Loses:${score.loses},Ties:${score.Ties}`);
    */ 
     
   }

   function core(){
     document.querySelector('.scoreCard')
      .innerHTML =`Wins:${score.wins},Losses:${score.loses},Ties:${score.Ties}`  ; 

       
     }
   



 function pickingbyComputer()
      {
        const random =Math.random();  
      
        let computer='';
      
      if(random>=0 && random<1/3)
      {
        computer='Rock';

      }
      else if(random>=1/3 && random<2/3)
      {
        computer='Paper';

      }
      else if(random>=2/3 && random<1)
      {
        computer='Scissors';


      }
       return computer ;
    }