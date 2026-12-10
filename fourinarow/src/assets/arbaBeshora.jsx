import {useState} from "react";

function arbaBeshora() {

    const createBoard = () =>{
        const tempBoard =[];
        for (let i =0; i<7 ;i++){
            const row =[];
            for (let j =0; j<7 ;j++){
                row.push({value:"x", color:"red"})
            }
        tempBoard.push(row)
        }
        return tempBoard
    }



    const [board, setBoard] = useState();
    const print =() => {
        console.log(board)
    }

    return(
        <main>
           print()
        </main>
    )

}export default arbaBeshora;