function reducer(state,action){
    switch(action.type){
        case"ADD":{
         return{
            ...state,
               count:state.count+1
         }

        }
        case"SUB":{
 if(state.count==0){
alert("counter can't be negative")
return state
 }else{
 return{
     ...state,
 count:state.count-1
}
         }
        

        }
          case"RESET":{
            return{
                
                count:0
            }
            
        }
        default:{
            state;
        }
    }
}
export default reducer