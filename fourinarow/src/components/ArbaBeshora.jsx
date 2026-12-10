
import { useState, useEffect } from "react";
import "./ArbaBeshora.css"
import Instructions from "./Instructions";
import "./Instructions.css"
function ArbaBeshora() {

    const createBoard = () => {
        const tempBoard = [];
        for (let i = 0; i < 6; i++) {
            const row = []
            for (let j = 0; j < 7; j++) {
                row.push({value: "", color: "white", isWinning: false, dropDistance: 0})
            }
            tempBoard.push(row)
        }


        return tempBoard
    }

    const [board, setBoard] = useState(createBoard);
    const [player, setPlayer] = useState("red");
    const [winner, setWinner] = useState(null);
    const [timeLeft, setTimeLeft] = useState(10);
    const [player1Color, setPlayer1Color] = useState("red");
    const [player2Color, setPlayer2Color] = useState("blue");
    const [gameStarted, setGameStarted] = useState(false);
    const colorOptions = ["red", "blue", "yellow", "purple", "orange", "green", "pink", "turquoise", "gray", "brown"];
    const startGame = () => {
        setBoard(createBoard());
        setWinner(null);
        setPlayer(player1Color);
        setTimeLeft(10);
        setGameStarted(true)
    };
    const [gameMode, setGameMode] = useState("computer");
    const [isComputerThinking, setIsComputerThinking] = useState(false);
    const [showInstructions, setShowInstructions] = useState(false);



    useEffect(() => {
        setTimeLeft(10);
    }, [player, winner]);

    useEffect(() => {
        if (!gameStarted || winner !== null || isFull()) {
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
        }, 1000);

        return () => clearInterval(timer);
    }, [player, winner]);

    useEffect(() => {
        if (timeLeft === 0) {
            setPlayer((prevPlayer) =>
                prevPlayer === player1Color ? player2Color : player1Color
            );
            setTimeLeft(10);
        }
    },[timeLeft, gameStarted, winner, player1Color, player2Color]);

    useEffect(() => {
        if (
            !gameStarted || gameMode !== "computer" || winner !== null || isFull() || player !== player2Color
        ) {
            setIsComputerThinking(false);
            return;
        }
        setIsComputerThinking(true);
        const timeoutId = setTimeout(() => {
            const arrayCols = [];
            for (let col = 0; col < board[0].length; col++) {
                if (getIndexLowestEmptyRow(board, col) !== -1) {
                    arrayCols.push(col);
                }
            }
            if (arrayCols.length > 0) {
                const randomIndex = Math.floor(Math.random() * arrayCols.length);
                const randomCol = arrayCols[randomIndex];
                dropDiscInColumn(randomCol);
            }

            setIsComputerThinking(false);
        }, 3000);

        return () => clearTimeout(timeoutId);
    }, [gameStarted, gameMode, winner, player, player2Color, board]);

    const getIndexLowestEmptyRow = (currentBoard, colIndex) => {
        for (let i = currentBoard.length - 1; i >= 0; i--) {
            if (currentBoard[i][colIndex].value === "") {
                return i;
            }
        }
        return -1;
    };

    const dropDiscInColumn = (colIndex) => {
        if (winner !== null) {
            return;
        }

        const lowRow = getIndexLowestEmptyRow(board, colIndex);
        if (lowRow === -1) {
            return;
        }

        const newBoard = [...board];
        newBoard[lowRow] = [...newBoard[lowRow]];
        newBoard[lowRow][colIndex] = {
            ...newBoard[lowRow][colIndex],
            value: player,
            color: player,
            dropDistance: lowRow + 1
        };

        setBoard(newBoard);

        if (checkWinner(newBoard)) {
            setWinner(player);
            return;
        }

        setPlayer((prevPlayer) =>
            prevPlayer === player1Color ? player2Color : player1Color
        );
    };


    const handelClick = (rowIndex, colIndex) => {
        if (winner !== null) {
            return;
        }
        if (gameMode === "computer" && player === player2Color) {
            return;
        }
        if (isComputerThinking) {
            return;
        }

        dropDiscInColumn(colIndex);
    };


    const checkWinner = (currentBoard) => {
        //row
        for (let i = 0; i < currentBoard.length; i++) {
            let count = 1;
            for (let j = 0; j < currentBoard[i].length - 1; j++) {
                if (currentBoard[i][j].value !== "" && currentBoard[i][j].value === currentBoard[i][j + 1].value) {
                    count++;
                    if (count === 4) {
                        for (let k = 0; k < 4; k++) {
                            currentBoard[i][j + 1 - k].isWinning = true;
                        }
                        return true;
                    }
                } else {
                    count = 1;
                }
            }
        }
        //column
        for (let i = 0; i < currentBoard[0].length; i++) {
            let count = 1;
            for (let j = 0; j < currentBoard.length - 1; j++) {
                if (currentBoard[j][i].value !== "" && currentBoard[j][i].value === currentBoard[j + 1][i].value) {
                    count++;
                    if (count === 4) {
                        for (let k = 0; k < 4; k++) {
                            currentBoard[j + 1 - k][i].isWinning = true;
                        }
                        return true
                    }
                } else {
                    count = 1
                }
            }
        }
        //   מלמעלה ללמטה - אלכסון יורד
        for (let i = 0; i < currentBoard.length - 3; i++) {
            for (let j = 0; j < currentBoard[i].length - 3; j++) {
                const valStart = currentBoard[i][j].value;
                if (valStart !== "" &&
                    currentBoard[i + 1][j + 1].value === valStart &&
                    currentBoard[i + 2][j + 2].value === valStart &&
                    currentBoard[i + 3][j + 3].value === valStart) {

                    for (let k = 0; k < 4; k++) {
                        currentBoard[i + k][j + k].isWinning = true;
                    }
                    return true;
                }
            }
        }
        //   מלמטה ללמעלה - אלכסון עולה
        for (let i = 3; i < currentBoard.length; i++) {
            for (let j = 0; j < currentBoard[i].length - 3; j++) {
                const valStart = currentBoard[i][j].value;
                if (valStart !== "" &&
                    currentBoard[i - 1][j + 1].value === valStart &&
                    currentBoard[i - 2][j + 2].value === valStart &&
                    currentBoard[i - 3][j + 3].value === valStart) {
                    for (let k = 0; k < 4; k++) {
                        currentBoard[i - k][j + k].isWinning = true;
                    }
                    return true;
                }
            }
        }
        return false;
    };


    const newGame = () => {
        setBoard(createBoard)
        setWinner(null)
        setPlayer(player1Color)
        setTimeLeft(10);
        setIsComputerThinking(false)

    }

    const isFull = () => {
        for (let i = 0; i < board.length; i++) {
            for (let j = 0; j < board[i].length; j++) {
                if (board[i][j].value === "") {
                    return false;
                }
            }
        }
        return true;
    }

    const changeColors = () => {
        setBoard(createBoard());
        setWinner(null);
        setTimeLeft(10);
        setIsComputerThinking(false)
        setGameStarted(false);
    };


    return (
        <main>
            <h1>Arba Beshora</h1>

            {!gameStarted ? (
                <div>
                    <div>
                        <label>:צבע שחקן 1 </label>
                        <select
                            value={player1Color}
                            disabled={showInstructions}
                            onChange={(e) => setPlayer1Color(e.target.value)}
                        >
                            {colorOptions.map((color) => (
                                <option
                                    key={color}
                                    value={color}
                                    disabled={color === player2Color}
                                >
                                    {color}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label>{gameMode === "computer" ? ":צבע מחשב " : ":צבע שחקן 2 "}</label>
                        <select
                            value={player2Color}
                            disabled={showInstructions}
                            onChange={(e) => setPlayer2Color(e.target.value)}
                        >
                            {colorOptions.map((color) => (
                                <option
                                    key={color}
                                    value={color}
                                    disabled={color === player1Color}
                                >
                                    {color}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label>:מצב משחק </label>
                        <select
                            value={gameMode}
                            disabled={showInstructions}
                            onChange={(e) => setGameMode(e.target.value)}
                        >
                            <option value="pvp">שני שחקנים</option>
                            <option value="computer">נגד המחשב</option>
                        </select>
                    </div>

                    <div>
                        <button onClick={startGame}>התחל משחק</button>
                        <button onClick={() => setShowInstructions(true)}>הוראות</button>
                    </div>
                    {showInstructions && (
                        <Instructions onClose={() => setShowInstructions(false)} />
                    )}
                </div>
            ) : (
                <>
                    {winner === null ? (
                        <>
                            <h2 dir = "rtl">
                                {gameMode === "computer" ? (
                                    player === player1Color ? (
                                        <>
                                            התור של השחקן: <span dir="ltr">{player}</span>
                                        </>
                                    ) : (
                                        <>
                                            התור של המחשב: <span dir="ltr">{player}</span>
                                        </>
                                    )
                                ) : (
                                    <>
                                        התור של <span dir="ltr">{player}</span>
                                    </>
                                )}
                            </h2>
                            <h4>זמן שנותר {timeLeft} שניות</h4>
                            {isComputerThinking && <p>המחשב חושב...</p>}
                            {isFull() && <h2>תיקו אין מנצח אחד תנסו שוב </h2>}
                        </>
                    ) : (
                        <>
                            <h2>המנצח הוא</h2>
                            <p1 className="winner-name">{winner}</p1>
                        </>
                    )}

                    <table>
                        <tbody>
                        {board.map((row, rowIndex) => (
                            <tr key={rowIndex}>
                                {row.map((cell, colIndex) => (
                                    <td
                                        key={colIndex}
                                        style={{backgroundColor: cell.isWinning && "green"}}
                                    >
                                        <button
                                            key={`${rowIndex}-${colIndex}-${cell.value}`}
                                            className={cell.value !== "" ? "dropDiscit" : ""}
                                            onClick={() => handelClick(rowIndex, colIndex)}
                                            style={{
                                                backgroundColor: cell.color,
                                                borderRadius: "50%",
                                                "--drop-row": cell.dropDistance
                                            }}
                                        ></button>
                                    </td>
                                ))}
                            </tr>
                        ))}
                        </tbody>
                    </table>

                    <div className="buttons-row">
                        <button onClick={newGame}>משחק חדש</button>
                        <button onClick={changeColors}>שינוי משחק</button>
                    </div>



                </>
            )}
        </main>
    );
}

export default ArbaBeshora;