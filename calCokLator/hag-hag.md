<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Document</title>
  </head>
  <style>
    body {
      background: #fff;
      font-family: "Comic Sans MS", "Segoe UI", cursive, sans-serif;
    }

    .kalkulator {
      margin: 40px auto;
      padding: 24px;
      border: 3px solid #000;
      border-radius: 35px;
      width: 340px;
      box-sizing: border-box;
      background: #fff;
    }

    .nama-kamu {
      text-align: center;
      font-size: 1.4em;
      margin-bottom: 16px;
      color: #357bbe;
      font-weight: bold;
      font-family: "Comic Sans MS", cursive, sans-serif;
    }

    .tampilan {
      display: block;
      margin: 10px auto 30px auto;
      width: 96%;
      height: 50px;
      font-size: 1.5em;
      border: 2.5px solid #111;
      border-radius: 18px;
      outline: none;
      text-align: right;
      padding-right: 20px;
      background: #f7f7f7;
      font-family: inherit;
    }

    table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 13px;
    }

    button.tombol {
      width: 60px;
      height: 57px;
      font-size: 1.2em;
      background: #fff;
      border: 2px solid #222;
      border-radius: 17px;
      box-shadow: 1px 2px 0px #0004 inset;
      font-family: inherit;
      cursor: pointer;
      transition: background 0.2s;
      color: #222;
    }

    .table-container{
        display: flex;
        justify-content: center;
        align-items: center;
    }

    button.tombol:active {
      background: #f0f0f0;
    }

    button.operator {
      background: #e7eaf1;
      color: #222;
    }

    button.sama-dengan {
      background: #ed2323;
      color: #fff;
      border-color: #ed2323;
    }

    button.reset {
      height: 42px;
      font-size: 1.1em;
      background: #f7f7f7;
      border: 2px solid #222;
      border-radius: 10px;
      font-family: inherit;
      color: #222;
      margin-top: 17px;
      box-sizing: border-box;
    }

    tr {
      height: 56px;
    }

    button.tombol,
    .tampilan,
    .kalkulator {
      /* Simulate hand-drawn with subtle outline and shadow */
      box-shadow: 0 2px 0 #bbb, 0 0 0 3px #000 inset;
    }
  </style>
  <body>
    <div class="kalkulator">
      <div class="nama-kamu">Nama Kamu</div>
      <input type="text" class="tampilan" id="tampilan" disabled value="" />
      <div class="table-container">
        <table>
          <tr>
            <td><button class="tombol angka">7</button></td>
            <td><button class="tombol angka">8</button></td>
            <td><button class="tombol angka">9</button></td>
            <td><button class="tombol operator">/</button></td>
          </tr>
          <tr>
            <td><button class="tombol angka">4</button></td>
            <td><button class="tombol angka">5</button></td>
            <td><button class="tombol angka">6</button></td>
            <td><button class="tombol operator">x</button></td>
          </tr>
          <tr>
            <td><button class="tombol angka">1</button></td>
            <td><button class="tombol angka">2</button></td>
            <td><button class="tombol angka">3</button></td>
            <td><button class="tombol operator">-</button></td>
          </tr>
          <tr>
            <td><button class="tombol angka">.</button></td>
            <td><button class="tombol angka">0</button></td>
            <td><button class="tombol sama-dengan">=</button></td>
            <td><button class="tombol operator">+</button></td>
          </tr>
          <tr>
            <td colspan="4">
              <button class="tombol reset" style="width: 95%">Reset</button>
            </td>
          </tr>
        </table>
      </div>
    </div>
    <script src="calculator.js"></script>
  </body>
</html>





