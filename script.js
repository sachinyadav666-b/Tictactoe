let boxes = document.querySelectorAll(".box");
        console.log(boxes);
        let resetbt = document.querySelector("#reset-bt");
        let newbt = document.querySelector("#new-bt");
        let msgcontain=document.querySelector(".msg-contain")
        let msg=document.querySelector("#msg");        
        
        let turn0 = true; //playerx,player0
        let count= 0;

        const winpttrn = [
            [0, 1, 2],
            [0, 3, 6],
            [0, 4, 8],
            [1, 4, 7],
            [2, 5, 8],
            [2, 4, 6],
            [3, 4, 5],
            [6, 7, 8],
        ];

        const resetgame=()=>{
            turn0=true;
            enableboxes();
            msgcontain.classList.add("hide");
        }

        boxes.forEach((box) => {
            console.log(box);
            box.addEventListener("click", () => {
                if (turn0) {
                    box.innerText = "0"
                    box.style.color="hotpink"
                    turn0 = false;
                }
                else {
                    box.innerText = "X"
                    box.style.color="green"
                    turn0 = true;
                }
                box.disabled = true;

                count++;
                checkwinner();
                if(count>=9){
                    draw();
                    count=0;
                }
            });
        });

        const disableboxes=()=>{
            for(let box of boxes){
            box.disabled=true;
            }
        };

        const enableboxes=()=>{
            for(let box of boxes){
            box.disabled=false;
            box.innerText="";
            }
        };

        const showWinner=(Winner)=>{
            msg.innerText=`congrtulation, Winner is ${Winner}`;
            msgcontain.classList.remove('hide');
            disableboxes();
        }

        const draw=()=>{
            msg.innerText="No one is winner, Match draw";
            msgcontain.classList.remove('hide');
            disableboxes();
        }

        const checkwinner = () => {
            for (let pattern of winpttrn) {
                console.log(pattern);
                console.log(pattern[0]);
                console.log(pattern[1]);
                console.log(pattern[2]);
                let pos1val = boxes[pattern[0]].innerText;
                let pos2val = boxes[pattern[1]].innerText;
                let pos3val = boxes[pattern[2]].innerText;

                if (pos1val != "" && pos2val != "" && pos3val != "") {
                    if (pos1val == pos2val && pos2val == pos3val) {
                        showWinner(pos1val);
                        count=0;
                    }
                }
                
            }
        }

        

        newbt.addEventListener("click", resetgame);
        resetbt.addEventListener("click", resetgame);