$(document).ready(function() {
        let currentPlayer = 'X';
        let cells = [];
        let bigBoard = [null, null, null, null, null, null, null, null, null];
        let activeBoardIndex = null; 
        let scoreX = 0;
        let scoreO = 0;
        let playerX = '';
        let playerO = '';
        let scoreDraw = 0;
        let gameActive = true;


        for (let i = 0; i < 9; i++) {
          cells.push([null, null, null, null, null, null, null, null, null]);
        }



        /**********************************************
        nazwa funkcji: checkWin
        opis funkcji: Sprawdza czy na podanej planszy 3x3 jest wygrana w rzedach, kolumnach lub na ukos albo czy jest remis
        parametry: boardCells - tablica z 9 polami planszy
        zwracany typ i opis: string lub null - zwraca 'X' lub 'O' jak ktos wygral, 'DRAW' przy remisie, albo null jak gra trwa dalej
       ***********************************************/
        function checkWin(boardCells) {
          const winCombos = [ [0, 1, 2] , [3 , 4, 5] , [6, 7,8] , [0 ,4 ,8] , [2, 4, 6] , [0, 3 ,6] , [1 ,4 ,7] , [2 ,5 ,8]];

          for (let i = 0; i < winCombos.length; i++) {
            const [a, b, c] = winCombos[i];

    
          if (boardCells[a] !== null && boardCells[a] !== 'DRAW' && boardCells[a] === boardCells[b] && boardCells[a] === boardCells[c]) {
            return boardCells[a];
          }
          }

          if (!boardCells.includes(null)) {
          return 'DRAW';
          }

          return null;
        }
        

        /**********************************************
        nazwa funkcji: obsluga klikniecia .cell
        opis funkcji: Obsluguje klikniecie w pojedyncze pole, wstawia X lub O, sprawdza wygrana na malej i duzej planszy oraz zmienia ture gracza
        parametry: obiekty typu this
        zwracany typ i opis: brak (void) - funkcja przerywa dzialanie przez return przy blednym ruchu lub koncu gry
        ***********************************************/

        $('#board').on('click', '.cell', function(){
          const bIdx = Number($(this).data('board'));
          const cIdx = Number($(this).data('cell'));
       
          if(!gameActive){
            return;
          }

          if(activeBoardIndex !== null && activeBoardIndex !== bIdx){
            return;
          }

          if (bigBoard[bIdx] !== null) {
            return;
          }

          if (cells[bIdx][cIdx] !== null) {
            return;
          }

          cells[bIdx][cIdx] = currentPlayer;
          $(this).text(currentPlayer);

          if (currentPlayer == 'X') {
            $(this).addClass('text-warning');
          } else {
            $(this).addClass('text-info');
          }

          let miniWin = checkWin(cells[bIdx]);

          if (miniWin != null) {
            bigBoard[bIdx] = miniWin;
            let currentMiniBoard = $('.mini-board[data-board="' + bIdx + '"]');
            
            if (miniWin == 'X') {
              currentMiniBoard.addClass('bg-danger bg-opacity-25');
            } else if (miniWin == 'O') {
              currentMiniBoard.addClass('bg-info bg-opacity-25');
            } else {
              currentMiniBoard.addClass('bg-secondary bg-opacity-25');
            }
          }

          

          let globalWinner = checkWin(bigBoard);

          if (globalWinner != null) {
            gameActive = false;

            if (globalWinner == 'X') {
              scoreX++;
              $('#scoreX').text(scoreX);
              $('#ktoZaczyna').html('Wygrał: <span class="text-warning">' + playerX + '</span>');
            } else if (globalWinner == 'O') {
              scoreO++;
              $('#scoreO').text(scoreO);
              $('#ktoZaczyna').html('Wygrał: <span class="text-info">' + playerO + '</span>');
            } else {
              scoreDraw++;
              $('#scoreDraw').text(scoreDraw);
              $('#ktoZaczyna').text('Remis!');
            }
            
            return;
          }



          if (bigBoard[cIdx] != null) {
            activeBoardIndex = null;
          } else {
            activeBoardIndex = cIdx;
          }

          $('.mini-board').removeClass('border-warning');
          $('.mini-board').addClass('border-info');

          if (activeBoardIndex != null) {
            $('.mini-board[data-board="' + activeBoardIndex + '"]').removeClass('border-info');
            $('.mini-board[data-board="' + activeBoardIndex + '"]').addClass('border-warning');
          } else {
            for (let i = 0; i < 9; i++) {
              if (bigBoard[i] == null) {
                $('.mini-board[data-board="' + i + '"]').removeClass('border-info');
                $('.mini-board[data-board="' + i + '"]').addClass('border-warning');
              }
            }
          }

          if (currentPlayer == 'X') {
            currentPlayer = 'O';
            $('#ktoZaczyna').html('Ruch: <span class="text-info">' + playerO + '</span>');
          } else {
            currentPlayer = 'X';
            $('#ktoZaczyna').html('Ruch: <span class="text-warning">' + playerX + '</span>');
          }

        });

        /**********************************************
        nazwa funkcji: obsluga klikniecia #startBtn
        opis funkcji: Pobiera imiona graczy z formularza, sprawdza czy nie sa puste, chowa okienko startowe i rysuje plansze
        parametry: brak
        zwracany typ i opis: funkcja nic nie zwraca, ukrywa okno startowe (lub pokazuje blad) i wywoluje rysowanie planszy
        ***********************************************/
        $('#startBtn').on('click', function() {
          playerX = $('#playerX').val().trim();
          playerO = $('#playerO').val().trim();

          if (playerX === '' || playerO === '') {
            $('#errorMessege').removeClass('d-none');
          } else {
            $('#popup').addClass('d-none');
            $('#ktoZaczyna').html('Ruch: <span class="text-warning">' + playerX + '</span>');
            paintBoard();
          }
        });

          /**********************************************
          nazwa funkcji: paintBoard
          opis funkcji: Czysci glowny kontener i generuje w petli 9 malych plansz po 9 pol do gry
          parametry: brak
          zwracany typ i opis: funkcja nic nie zwraca, wstawia wygenerowany kod HTML planszy 9x9 bezposrednio na strone
          ***********************************************/
          function paintBoard(){
          const $board = $('#board');
          $board.empty();

          for (let i = 0; i < 9; i++) {
              let bigCells = '';
              for (let j = 0; j < 9; j++) {
                bigCells += `<div class="col-4 border border-light cell d-flex justify-content-center align-items-center" data-board="${i}" data-cell="${j}"></div>`;
              }

              $board.append(`
                <div class="col-4 border border-info border-2 p-2 d-flex align-items-center mini-board" data-board="${i}">
                  <div class="row g-0 w-100">
                    ${bigCells}
                  </div>
                </div>
              `);
          }
        }


        /**********************************************
        nazwa funkcji: obsluga klikniecia #newGaameButton
        opis funkcji: Resetuje stan planszy i rozpoczyna nowa runde z zachowaniem dotychczasowych wynikow graczy
        parametry: brak
        zwracany typ i opis: funkcja nic nie zwraca, czysci tablice w pamieci, ustawia ruch na gracza X i odswieza plansze
        ***********************************************/
        $('#newGaameButton').on('click', function() {
          cells = [];
          for (let i = 0; i < 9; i++) {
            cells.push([null, null, null, null, null, null, null, null, null]);
          }

          bigBoard = [null, null, null, null, null, null, null, null, null];
          activeBoardIndex = null;
          gameActive = true;
          currentPlayer = 'X';

          $('#ktoZaczyna').html('Ruch: <span class="text-warning">' + playerX + '</span>');
          paintBoard();
        });




        /**********************************************
        nazwa funkcji: obsluga klikniecia #resetButton
        opis funkcji: Zeruje licznik wygranych i remisow oraz czysci plansze do stanu poczatkowego
        parametry: brak
        zwracany typ i opis: funkcja nic nie zwraca, zeruje liczniki w tabeli wynikow i resetuje cala plansze
        ***********************************************/
        $('#resetButton').on('click', function() {
          scoreX = 0;
          scoreO = 0;
          scoreDraw = 0;

          $('#scoreX').text(0);
          $('#scoreO').text(0);
          $('#scoreDraw').text(0);

          cells = [];
          for (let i = 0; i < 9; i++) {
            cells.push([null, null, null, null, null, null, null, null, null]);
          }

          bigBoard = [null, null, null, null, null, null, null, null, null];
          activeBoardIndex = null;
          gameActive = true;
          currentPlayer = 'X';

          $('#ktoZaczyna').html('Ruch: <span class="text-warning">' + playerX + '</span>');
          paintBoard();
        });

      });
      