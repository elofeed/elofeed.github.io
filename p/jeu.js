(function(){
'use strict';
const Chess=(function(){var exports,define;/*
 * Copyright (c) 2020, Jeff Hlywa (jhlywa@gmail.com)
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice,
 *    this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the documentation
 *    and/or other materials provided with the distribution.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
 * POSSIBILITY OF SUCH DAMAGE.
 *
 *----------------------------------------------------------------------------*/

/* minified license below  */

/* @license
 * Copyright (c) 2018, Jeff Hlywa (jhlywa@gmail.com)
 * Released under the BSD license
 * https://github.com/jhlywa/chess.js/blob/master/LICENSE
 */

var Chess = function(fen) {
  var BLACK = 'b'
  var WHITE = 'w'

  var EMPTY = -1

  var PAWN = 'p'
  var KNIGHT = 'n'
  var BISHOP = 'b'
  var ROOK = 'r'
  var QUEEN = 'q'
  var KING = 'k'

  var SYMBOLS = 'pnbrqkPNBRQK'

  var DEFAULT_POSITION =
    'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'

  var POSSIBLE_RESULTS = ['1-0', '0-1', '1/2-1/2', '*']

  var PAWN_OFFSETS = {
    b: [16, 32, 17, 15],
    w: [-16, -32, -17, -15]
  }

  var PIECE_OFFSETS = {
    n: [-18, -33, -31, -14, 18, 33, 31, 14],
    b: [-17, -15, 17, 15],
    r: [-16, 1, 16, -1],
    q: [-17, -16, -15, 1, 17, 16, 15, -1],
    k: [-17, -16, -15, 1, 17, 16, 15, -1]
  }

  // prettier-ignore
  var ATTACKS = [
    20, 0, 0, 0, 0, 0, 0, 24,  0, 0, 0, 0, 0, 0,20, 0,
     0,20, 0, 0, 0, 0, 0, 24,  0, 0, 0, 0, 0,20, 0, 0,
     0, 0,20, 0, 0, 0, 0, 24,  0, 0, 0, 0,20, 0, 0, 0,
     0, 0, 0,20, 0, 0, 0, 24,  0, 0, 0,20, 0, 0, 0, 0,
     0, 0, 0, 0,20, 0, 0, 24,  0, 0,20, 0, 0, 0, 0, 0,
     0, 0, 0, 0, 0,20, 2, 24,  2,20, 0, 0, 0, 0, 0, 0,
     0, 0, 0, 0, 0, 2,53, 56, 53, 2, 0, 0, 0, 0, 0, 0,
    24,24,24,24,24,24,56,  0, 56,24,24,24,24,24,24, 0,
     0, 0, 0, 0, 0, 2,53, 56, 53, 2, 0, 0, 0, 0, 0, 0,
     0, 0, 0, 0, 0,20, 2, 24,  2,20, 0, 0, 0, 0, 0, 0,
     0, 0, 0, 0,20, 0, 0, 24,  0, 0,20, 0, 0, 0, 0, 0,
     0, 0, 0,20, 0, 0, 0, 24,  0, 0, 0,20, 0, 0, 0, 0,
     0, 0,20, 0, 0, 0, 0, 24,  0, 0, 0, 0,20, 0, 0, 0,
     0,20, 0, 0, 0, 0, 0, 24,  0, 0, 0, 0, 0,20, 0, 0,
    20, 0, 0, 0, 0, 0, 0, 24,  0, 0, 0, 0, 0, 0,20
  ];

  // prettier-ignore
  var RAYS = [
     17,  0,  0,  0,  0,  0,  0, 16,  0,  0,  0,  0,  0,  0, 15, 0,
      0, 17,  0,  0,  0,  0,  0, 16,  0,  0,  0,  0,  0, 15,  0, 0,
      0,  0, 17,  0,  0,  0,  0, 16,  0,  0,  0,  0, 15,  0,  0, 0,
      0,  0,  0, 17,  0,  0,  0, 16,  0,  0,  0, 15,  0,  0,  0, 0,
      0,  0,  0,  0, 17,  0,  0, 16,  0,  0, 15,  0,  0,  0,  0, 0,
      0,  0,  0,  0,  0, 17,  0, 16,  0, 15,  0,  0,  0,  0,  0, 0,
      0,  0,  0,  0,  0,  0, 17, 16, 15,  0,  0,  0,  0,  0,  0, 0,
      1,  1,  1,  1,  1,  1,  1,  0, -1, -1,  -1,-1, -1, -1, -1, 0,
      0,  0,  0,  0,  0,  0,-15,-16,-17,  0,  0,  0,  0,  0,  0, 0,
      0,  0,  0,  0,  0,-15,  0,-16,  0,-17,  0,  0,  0,  0,  0, 0,
      0,  0,  0,  0,-15,  0,  0,-16,  0,  0,-17,  0,  0,  0,  0, 0,
      0,  0,  0,-15,  0,  0,  0,-16,  0,  0,  0,-17,  0,  0,  0, 0,
      0,  0,-15,  0,  0,  0,  0,-16,  0,  0,  0,  0,-17,  0,  0, 0,
      0,-15,  0,  0,  0,  0,  0,-16,  0,  0,  0,  0,  0,-17,  0, 0,
    -15,  0,  0,  0,  0,  0,  0,-16,  0,  0,  0,  0,  0,  0,-17
  ];

  var SHIFTS = { p: 0, n: 1, b: 2, r: 3, q: 4, k: 5 }

  var FLAGS = {
    NORMAL: 'n',
    CAPTURE: 'c',
    BIG_PAWN: 'b',
    EP_CAPTURE: 'e',
    PROMOTION: 'p',
    KSIDE_CASTLE: 'k',
    QSIDE_CASTLE: 'q'
  }

  var BITS = {
    NORMAL: 1,
    CAPTURE: 2,
    BIG_PAWN: 4,
    EP_CAPTURE: 8,
    PROMOTION: 16,
    KSIDE_CASTLE: 32,
    QSIDE_CASTLE: 64
  }

  var RANK_1 = 7
  var RANK_2 = 6
  var RANK_3 = 5
  var RANK_4 = 4
  var RANK_5 = 3
  var RANK_6 = 2
  var RANK_7 = 1
  var RANK_8 = 0

  // prettier-ignore
  var SQUARES = {
    a8:   0, b8:   1, c8:   2, d8:   3, e8:   4, f8:   5, g8:   6, h8:   7,
    a7:  16, b7:  17, c7:  18, d7:  19, e7:  20, f7:  21, g7:  22, h7:  23,
    a6:  32, b6:  33, c6:  34, d6:  35, e6:  36, f6:  37, g6:  38, h6:  39,
    a5:  48, b5:  49, c5:  50, d5:  51, e5:  52, f5:  53, g5:  54, h5:  55,
    a4:  64, b4:  65, c4:  66, d4:  67, e4:  68, f4:  69, g4:  70, h4:  71,
    a3:  80, b3:  81, c3:  82, d3:  83, e3:  84, f3:  85, g3:  86, h3:  87,
    a2:  96, b2:  97, c2:  98, d2:  99, e2: 100, f2: 101, g2: 102, h2: 103,
    a1: 112, b1: 113, c1: 114, d1: 115, e1: 116, f1: 117, g1: 118, h1: 119
  };

  var ROOKS = {
    w: [
      { square: SQUARES.a1, flag: BITS.QSIDE_CASTLE },
      { square: SQUARES.h1, flag: BITS.KSIDE_CASTLE }
    ],
    b: [
      { square: SQUARES.a8, flag: BITS.QSIDE_CASTLE },
      { square: SQUARES.h8, flag: BITS.KSIDE_CASTLE }
    ]
  }

  var board = new Array(128)
  var kings = { w: EMPTY, b: EMPTY }
  var turn = WHITE
  var castling = { w: 0, b: 0 }
  var ep_square = EMPTY
  var half_moves = 0
  var move_number = 1
  var history = []
  var header = {}

  /* if the user passes in a fen string, load it, else default to
   * starting position
   */
  if (typeof fen === 'undefined') {
    load(DEFAULT_POSITION)
  } else {
    load(fen)
  }

  function clear(keep_headers) {
    if (typeof keep_headers === 'undefined') {
      keep_headers = false
    }

    board = new Array(128)
    kings = { w: EMPTY, b: EMPTY }
    turn = WHITE
    castling = { w: 0, b: 0 }
    ep_square = EMPTY
    half_moves = 0
    move_number = 1
    history = []
    if (!keep_headers) header = {}
    update_setup(generate_fen())
  }

  function reset() {
    load(DEFAULT_POSITION)
  }

  function load(fen, keep_headers) {
    if (typeof keep_headers === 'undefined') {
      keep_headers = false
    }

    var tokens = fen.split(/\s+/)
    var position = tokens[0]
    var square = 0

    if (!validate_fen(fen).valid) {
      return false
    }

    clear(keep_headers)

    for (var i = 0; i < position.length; i++) {
      var piece = position.charAt(i)

      if (piece === '/') {
        square += 8
      } else if (is_digit(piece)) {
        square += parseInt(piece, 10)
      } else {
        var color = piece < 'a' ? WHITE : BLACK
        put({ type: piece.toLowerCase(), color: color }, algebraic(square))
        square++
      }
    }

    turn = tokens[1]

    if (tokens[2].indexOf('K') > -1) {
      castling.w |= BITS.KSIDE_CASTLE
    }
    if (tokens[2].indexOf('Q') > -1) {
      castling.w |= BITS.QSIDE_CASTLE
    }
    if (tokens[2].indexOf('k') > -1) {
      castling.b |= BITS.KSIDE_CASTLE
    }
    if (tokens[2].indexOf('q') > -1) {
      castling.b |= BITS.QSIDE_CASTLE
    }

    ep_square = tokens[3] === '-' ? EMPTY : SQUARES[tokens[3]]
    half_moves = parseInt(tokens[4], 10)
    move_number = parseInt(tokens[5], 10)

    update_setup(generate_fen())

    return true
  }

  /* TODO: this function is pretty much crap - it validates structure but
   * completely ignores content (e.g. doesn't verify that each side has a king)
   * ... we should rewrite this, and ditch the silly error_number field while
   * we're at it
   */
  function validate_fen(fen) {
    var errors = {
      0: 'No errors.',
      1: 'FEN string must contain six space-delimited fields.',
      2: '6th field (move number) must be a positive integer.',
      3: '5th field (half move counter) must be a non-negative integer.',
      4: '4th field (en-passant square) is invalid.',
      5: '3rd field (castling availability) is invalid.',
      6: '2nd field (side to move) is invalid.',
      7: "1st field (piece positions) does not contain 8 '/'-delimited rows.",
      8: '1st field (piece positions) is invalid [consecutive numbers].',
      9: '1st field (piece positions) is invalid [invalid piece].',
      10: '1st field (piece positions) is invalid [row too large].',
      11: 'Illegal en-passant square'
    }

    /* 1st criterion: 6 space-seperated fields? */
    var tokens = fen.split(/\s+/)
    if (tokens.length !== 6) {
      return { valid: false, error_number: 1, error: errors[1] }
    }

    /* 2nd criterion: move number field is a integer value > 0? */
    if (isNaN(tokens[5]) || parseInt(tokens[5], 10) <= 0) {
      return { valid: false, error_number: 2, error: errors[2] }
    }

    /* 3rd criterion: half move counter is an integer >= 0? */
    if (isNaN(tokens[4]) || parseInt(tokens[4], 10) < 0) {
      return { valid: false, error_number: 3, error: errors[3] }
    }

    /* 4th criterion: 4th field is a valid e.p.-string? */
    if (!/^(-|[abcdefgh][36])$/.test(tokens[3])) {
      return { valid: false, error_number: 4, error: errors[4] }
    }

    /* 5th criterion: 3th field is a valid castle-string? */
    if (!/^(KQ?k?q?|Qk?q?|kq?|q|-)$/.test(tokens[2])) {
      return { valid: false, error_number: 5, error: errors[5] }
    }

    /* 6th criterion: 2nd field is "w" (white) or "b" (black)? */
    if (!/^(w|b)$/.test(tokens[1])) {
      return { valid: false, error_number: 6, error: errors[6] }
    }

    /* 7th criterion: 1st field contains 8 rows? */
    var rows = tokens[0].split('/')
    if (rows.length !== 8) {
      return { valid: false, error_number: 7, error: errors[7] }
    }

    /* 8th criterion: every row is valid? */
    for (var i = 0; i < rows.length; i++) {
      /* check for right sum of fields AND not two numbers in succession */
      var sum_fields = 0
      var previous_was_number = false

      for (var k = 0; k < rows[i].length; k++) {
        if (!isNaN(rows[i][k])) {
          if (previous_was_number) {
            return { valid: false, error_number: 8, error: errors[8] }
          }
          sum_fields += parseInt(rows[i][k], 10)
          previous_was_number = true
        } else {
          if (!/^[prnbqkPRNBQK]$/.test(rows[i][k])) {
            return { valid: false, error_number: 9, error: errors[9] }
          }
          sum_fields += 1
          previous_was_number = false
        }
      }
      if (sum_fields !== 8) {
        return { valid: false, error_number: 10, error: errors[10] }
      }
    }

    if (
      (tokens[3][1] == '3' && tokens[1] == 'w') ||
      (tokens[3][1] == '6' && tokens[1] == 'b')
    ) {
      return { valid: false, error_number: 11, error: errors[11] }
    }

    /* everything's okay! */
    return { valid: true, error_number: 0, error: errors[0] }
  }

  function generate_fen() {
    var empty = 0
    var fen = ''

    for (var i = SQUARES.a8; i <= SQUARES.h1; i++) {
      if (board[i] == null) {
        empty++
      } else {
        if (empty > 0) {
          fen += empty
          empty = 0
        }
        var color = board[i].color
        var piece = board[i].type

        fen += color === WHITE ? piece.toUpperCase() : piece.toLowerCase()
      }

      if ((i + 1) & 0x88) {
        if (empty > 0) {
          fen += empty
        }

        if (i !== SQUARES.h1) {
          fen += '/'
        }

        empty = 0
        i += 8
      }
    }

    var cflags = ''
    if (castling[WHITE] & BITS.KSIDE_CASTLE) {
      cflags += 'K'
    }
    if (castling[WHITE] & BITS.QSIDE_CASTLE) {
      cflags += 'Q'
    }
    if (castling[BLACK] & BITS.KSIDE_CASTLE) {
      cflags += 'k'
    }
    if (castling[BLACK] & BITS.QSIDE_CASTLE) {
      cflags += 'q'
    }

    /* do we have an empty castling flag? */
    cflags = cflags || '-'
    var epflags = ep_square === EMPTY ? '-' : algebraic(ep_square)

    return [fen, turn, cflags, epflags, half_moves, move_number].join(' ')
  }

  function set_header(args) {
    for (var i = 0; i < args.length; i += 2) {
      if (typeof args[i] === 'string' && typeof args[i + 1] === 'string') {
        header[args[i]] = args[i + 1]
      }
    }
    return header
  }

  /* called when the initial board setup is changed with put() or remove().
   * modifies the SetUp and FEN properties of the header object.  if the FEN is
   * equal to the default position, the SetUp and FEN are deleted
   * the setup is only updated if history.length is zero, ie moves haven't been
   * made.
   */
  function update_setup(fen) {
    if (history.length > 0) return

    if (fen !== DEFAULT_POSITION) {
      header['SetUp'] = '1'
      header['FEN'] = fen
    } else {
      delete header['SetUp']
      delete header['FEN']
    }
  }

  function get(square) {
    var piece = board[SQUARES[square]]
    return piece ? { type: piece.type, color: piece.color } : null
  }

  function put(piece, square) {
    /* check for valid piece object */
    if (!('type' in piece && 'color' in piece)) {
      return false
    }

    /* check for piece */
    if (SYMBOLS.indexOf(piece.type.toLowerCase()) === -1) {
      return false
    }

    /* check for valid square */
    if (!(square in SQUARES)) {
      return false
    }

    var sq = SQUARES[square]

    /* don't let the user place more than one king */
    if (
      piece.type == KING &&
      !(kings[piece.color] == EMPTY || kings[piece.color] == sq)
    ) {
      return false
    }

    board[sq] = { type: piece.type, color: piece.color }
    if (piece.type === KING) {
      kings[piece.color] = sq
    }

    update_setup(generate_fen())

    return true
  }

  function remove(square) {
    var piece = get(square)
    board[SQUARES[square]] = null
    if (piece && piece.type === KING) {
      kings[piece.color] = EMPTY
    }

    update_setup(generate_fen())

    return piece
  }

  function build_move(board, from, to, flags, promotion) {
    var move = {
      color: turn,
      from: from,
      to: to,
      flags: flags,
      piece: board[from].type
    }

    if (promotion) {
      move.flags |= BITS.PROMOTION
      move.promotion = promotion
    }

    if (board[to]) {
      move.captured = board[to].type
    } else if (flags & BITS.EP_CAPTURE) {
      move.captured = PAWN
    }
    return move
  }

  function generate_moves(options) {
    function add_move(board, moves, from, to, flags) {
      /* if pawn promotion */
      if (
        board[from].type === PAWN &&
        (rank(to) === RANK_8 || rank(to) === RANK_1)
      ) {
        var pieces = [QUEEN, ROOK, BISHOP, KNIGHT]
        for (var i = 0, len = pieces.length; i < len; i++) {
          moves.push(build_move(board, from, to, flags, pieces[i]))
        }
      } else {
        moves.push(build_move(board, from, to, flags))
      }
    }

    var moves = []
    var us = turn
    var them = swap_color(us)
    var second_rank = { b: RANK_7, w: RANK_2 }

    var first_sq = SQUARES.a8
    var last_sq = SQUARES.h1
    var single_square = false

    /* do we want legal moves? */
    var legal =
      typeof options !== 'undefined' && 'legal' in options
        ? options.legal
        : true

    /* are we generating moves for a single square? */
    if (typeof options !== 'undefined' && 'square' in options) {
      if (options.square in SQUARES) {
        first_sq = last_sq = SQUARES[options.square]
        single_square = true
      } else {
        /* invalid square */
        return []
      }
    }

    for (var i = first_sq; i <= last_sq; i++) {
      /* did we run off the end of the board */
      if (i & 0x88) {
        i += 7
        continue
      }

      var piece = board[i]
      if (piece == null || piece.color !== us) {
        continue
      }

      if (piece.type === PAWN) {
        /* single square, non-capturing */
        var square = i + PAWN_OFFSETS[us][0]
        if (board[square] == null) {
          add_move(board, moves, i, square, BITS.NORMAL)

          /* double square */
          var square = i + PAWN_OFFSETS[us][1]
          if (second_rank[us] === rank(i) && board[square] == null) {
            add_move(board, moves, i, square, BITS.BIG_PAWN)
          }
        }

        /* pawn captures */
        for (j = 2; j < 4; j++) {
          var square = i + PAWN_OFFSETS[us][j]
          if (square & 0x88) continue

          if (board[square] != null && board[square].color === them) {
            add_move(board, moves, i, square, BITS.CAPTURE)
          } else if (square === ep_square) {
            add_move(board, moves, i, ep_square, BITS.EP_CAPTURE)
          }
        }
      } else {
        for (var j = 0, len = PIECE_OFFSETS[piece.type].length; j < len; j++) {
          var offset = PIECE_OFFSETS[piece.type][j]
          var square = i

          while (true) {
            square += offset
            if (square & 0x88) break

            if (board[square] == null) {
              add_move(board, moves, i, square, BITS.NORMAL)
            } else {
              if (board[square].color === us) break
              add_move(board, moves, i, square, BITS.CAPTURE)
              break
            }

            /* break, if knight or king */
            if (piece.type === 'n' || piece.type === 'k') break
          }
        }
      }
    }

    /* check for castling if: a) we're generating all moves, or b) we're doing
     * single square move generation on the king's square
     */
    if (!single_square || last_sq === kings[us]) {
      /* king-side castling */
      if (castling[us] & BITS.KSIDE_CASTLE) {
        var castling_from = kings[us]
        var castling_to = castling_from + 2

        if (
          board[castling_from + 1] == null &&
          board[castling_to] == null &&
          !attacked(them, kings[us]) &&
          !attacked(them, castling_from + 1) &&
          !attacked(them, castling_to)
        ) {
          add_move(board, moves, kings[us], castling_to, BITS.KSIDE_CASTLE)
        }
      }

      /* queen-side castling */
      if (castling[us] & BITS.QSIDE_CASTLE) {
        var castling_from = kings[us]
        var castling_to = castling_from - 2

        if (
          board[castling_from - 1] == null &&
          board[castling_from - 2] == null &&
          board[castling_from - 3] == null &&
          !attacked(them, kings[us]) &&
          !attacked(them, castling_from - 1) &&
          !attacked(them, castling_to)
        ) {
          add_move(board, moves, kings[us], castling_to, BITS.QSIDE_CASTLE)
        }
      }
    }

    /* return all pseudo-legal moves (this includes moves that allow the king
     * to be captured)
     */
    if (!legal) {
      return moves
    }

    /* filter out illegal moves */
    var legal_moves = []
    for (var i = 0, len = moves.length; i < len; i++) {
      make_move(moves[i])
      if (!king_attacked(us)) {
        legal_moves.push(moves[i])
      }
      undo_move()
    }

    return legal_moves
  }

  /* convert a move from 0x88 coordinates to Standard Algebraic Notation
   * (SAN)
   *
   * @param {boolean} sloppy Use the sloppy SAN generator to work around over
   * disambiguation bugs in Fritz and Chessbase.  See below:
   *
   * r1bqkbnr/ppp2ppp/2n5/1B1pP3/4P3/8/PPPP2PP/RNBQK1NR b KQkq - 2 4
   * 4. ... Nge7 is overly disambiguated because the knight on c6 is pinned
   * 4. ... Ne7 is technically the valid SAN
   */
  function move_to_san(move, sloppy) {
    var output = ''

    if (move.flags & BITS.KSIDE_CASTLE) {
      output = 'O-O'
    } else if (move.flags & BITS.QSIDE_CASTLE) {
      output = 'O-O-O'
    } else {
      var disambiguator = get_disambiguator(move, sloppy)

      if (move.piece !== PAWN) {
        output += move.piece.toUpperCase() + disambiguator
      }

      if (move.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
        if (move.piece === PAWN) {
          output += algebraic(move.from)[0]
        }
        output += 'x'
      }

      output += algebraic(move.to)

      if (move.flags & BITS.PROMOTION) {
        output += '=' + move.promotion.toUpperCase()
      }
    }

    make_move(move)
    if (in_check()) {
      if (in_checkmate()) {
        output += '#'
      } else {
        output += '+'
      }
    }
    undo_move()

    return output
  }

  // parses all of the decorators out of a SAN string
  function stripped_san(move) {
    return move.replace(/=/, '').replace(/[+#]?[?!]*$/, '')
  }

  function attacked(color, square) {
    for (var i = SQUARES.a8; i <= SQUARES.h1; i++) {
      /* did we run off the end of the board */
      if (i & 0x88) {
        i += 7
        continue
      }

      /* if empty square or wrong color */
      if (board[i] == null || board[i].color !== color) continue

      var piece = board[i]
      var difference = i - square
      var index = difference + 119

      if (ATTACKS[index] & (1 << SHIFTS[piece.type])) {
        if (piece.type === PAWN) {
          if (difference > 0) {
            if (piece.color === WHITE) return true
          } else {
            if (piece.color === BLACK) return true
          }
          continue
        }

        /* if the piece is a knight or a king */
        if (piece.type === 'n' || piece.type === 'k') return true

        var offset = RAYS[index]
        var j = i + offset

        var blocked = false
        while (j !== square) {
          if (board[j] != null) {
            blocked = true
            break
          }
          j += offset
        }

        if (!blocked) return true
      }
    }

    return false
  }

  function king_attacked(color) {
    return attacked(swap_color(color), kings[color])
  }

  function in_check() {
    return king_attacked(turn)
  }

  function in_checkmate() {
    return in_check() && generate_moves().length === 0
  }

  function in_stalemate() {
    return !in_check() && generate_moves().length === 0
  }

  function insufficient_material() {
    var pieces = {}
    var bishops = []
    var num_pieces = 0
    var sq_color = 0

    for (var i = SQUARES.a8; i <= SQUARES.h1; i++) {
      sq_color = (sq_color + 1) % 2
      if (i & 0x88) {
        i += 7
        continue
      }

      var piece = board[i]
      if (piece) {
        pieces[piece.type] = piece.type in pieces ? pieces[piece.type] + 1 : 1
        if (piece.type === BISHOP) {
          bishops.push(sq_color)
        }
        num_pieces++
      }
    }

    /* k vs. k */
    if (num_pieces === 2) {
      return true
    } else if (
      /* k vs. kn .... or .... k vs. kb */
      num_pieces === 3 &&
      (pieces[BISHOP] === 1 || pieces[KNIGHT] === 1)
    ) {
      return true
    } else if (num_pieces === pieces[BISHOP] + 2) {
      /* kb vs. kb where any number of bishops are all on the same color */
      var sum = 0
      var len = bishops.length
      for (var i = 0; i < len; i++) {
        sum += bishops[i]
      }
      if (sum === 0 || sum === len) {
        return true
      }
    }

    return false
  }

  function in_threefold_repetition() {
    /* TODO: while this function is fine for casual use, a better
     * implementation would use a Zobrist key (instead of FEN). the
     * Zobrist key would be maintained in the make_move/undo_move functions,
     * avoiding the costly that we do below.
     */
    var moves = []
    var positions = {}
    var repetition = false

    while (true) {
      var move = undo_move()
      if (!move) break
      moves.push(move)
    }

    while (true) {
      /* remove the last two fields in the FEN string, they're not needed
       * when checking for draw by rep */
      var fen = generate_fen()
        .split(' ')
        .slice(0, 4)
        .join(' ')

      /* has the position occurred three or move times */
      positions[fen] = fen in positions ? positions[fen] + 1 : 1
      if (positions[fen] >= 3) {
        repetition = true
      }

      if (!moves.length) {
        break
      }
      make_move(moves.pop())
    }

    return repetition
  }

  function push(move) {
    history.push({
      move: move,
      kings: { b: kings.b, w: kings.w },
      turn: turn,
      castling: { b: castling.b, w: castling.w },
      ep_square: ep_square,
      half_moves: half_moves,
      move_number: move_number
    })
  }

  function make_move(move) {
    var us = turn
    var them = swap_color(us)
    push(move)

    board[move.to] = board[move.from]
    board[move.from] = null

    /* if ep capture, remove the captured pawn */
    if (move.flags & BITS.EP_CAPTURE) {
      if (turn === BLACK) {
        board[move.to - 16] = null
      } else {
        board[move.to + 16] = null
      }
    }

    /* if pawn promotion, replace with new piece */
    if (move.flags & BITS.PROMOTION) {
      board[move.to] = { type: move.promotion, color: us }
    }

    /* if we moved the king */
    if (board[move.to].type === KING) {
      kings[board[move.to].color] = move.to

      /* if we castled, move the rook next to the king */
      if (move.flags & BITS.KSIDE_CASTLE) {
        var castling_to = move.to - 1
        var castling_from = move.to + 1
        board[castling_to] = board[castling_from]
        board[castling_from] = null
      } else if (move.flags & BITS.QSIDE_CASTLE) {
        var castling_to = move.to + 1
        var castling_from = move.to - 2
        board[castling_to] = board[castling_from]
        board[castling_from] = null
      }

      /* turn off castling */
      castling[us] = ''
    }

    /* turn off castling if we move a rook */
    if (castling[us]) {
      for (var i = 0, len = ROOKS[us].length; i < len; i++) {
        if (
          move.from === ROOKS[us][i].square &&
          castling[us] & ROOKS[us][i].flag
        ) {
          castling[us] ^= ROOKS[us][i].flag
          break
        }
      }
    }

    /* turn off castling if we capture a rook */
    if (castling[them]) {
      for (var i = 0, len = ROOKS[them].length; i < len; i++) {
        if (
          move.to === ROOKS[them][i].square &&
          castling[them] & ROOKS[them][i].flag
        ) {
          castling[them] ^= ROOKS[them][i].flag
          break
        }
      }
    }

    /* if big pawn move, update the en passant square */
    if (move.flags & BITS.BIG_PAWN) {
      if (turn === 'b') {
        ep_square = move.to - 16
      } else {
        ep_square = move.to + 16
      }
    } else {
      ep_square = EMPTY
    }

    /* reset the 50 move counter if a pawn is moved or a piece is captured */
    if (move.piece === PAWN) {
      half_moves = 0
    } else if (move.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
      half_moves = 0
    } else {
      half_moves++
    }

    if (turn === BLACK) {
      move_number++
    }
    turn = swap_color(turn)
  }

  function undo_move() {
    var old = history.pop()
    if (old == null) {
      return null
    }

    var move = old.move
    kings = old.kings
    turn = old.turn
    castling = old.castling
    ep_square = old.ep_square
    half_moves = old.half_moves
    move_number = old.move_number

    var us = turn
    var them = swap_color(turn)

    board[move.from] = board[move.to]
    board[move.from].type = move.piece // to undo any promotions
    board[move.to] = null

    if (move.flags & BITS.CAPTURE) {
      board[move.to] = { type: move.captured, color: them }
    } else if (move.flags & BITS.EP_CAPTURE) {
      var index
      if (us === BLACK) {
        index = move.to - 16
      } else {
        index = move.to + 16
      }
      board[index] = { type: PAWN, color: them }
    }

    if (move.flags & (BITS.KSIDE_CASTLE | BITS.QSIDE_CASTLE)) {
      var castling_to, castling_from
      if (move.flags & BITS.KSIDE_CASTLE) {
        castling_to = move.to + 1
        castling_from = move.to - 1
      } else if (move.flags & BITS.QSIDE_CASTLE) {
        castling_to = move.to - 2
        castling_from = move.to + 1
      }

      board[castling_to] = board[castling_from]
      board[castling_from] = null
    }

    return move
  }

  /* this function is used to uniquely identify ambiguous moves */
  function get_disambiguator(move, sloppy) {
    var moves = generate_moves({ legal: !sloppy })

    var from = move.from
    var to = move.to
    var piece = move.piece

    var ambiguities = 0
    var same_rank = 0
    var same_file = 0

    for (var i = 0, len = moves.length; i < len; i++) {
      var ambig_from = moves[i].from
      var ambig_to = moves[i].to
      var ambig_piece = moves[i].piece

      /* if a move of the same piece type ends on the same to square, we'll
       * need to add a disambiguator to the algebraic notation
       */
      if (piece === ambig_piece && from !== ambig_from && to === ambig_to) {
        ambiguities++

        if (rank(from) === rank(ambig_from)) {
          same_rank++
        }

        if (file(from) === file(ambig_from)) {
          same_file++
        }
      }
    }

    if (ambiguities > 0) {
      /* if there exists a similar moving piece on the same rank and file as
       * the move in question, use the square as the disambiguator
       */
      if (same_rank > 0 && same_file > 0) {
        return algebraic(from)
      } else if (same_file > 0) {
        /* if the moving piece rests on the same file, use the rank symbol as the
         * disambiguator
         */
        return algebraic(from).charAt(1)
      } else {
        /* else use the file symbol */
        return algebraic(from).charAt(0)
      }
    }

    return ''
  }

  function ascii() {
    var s = '   +------------------------+\n'
    for (var i = SQUARES.a8; i <= SQUARES.h1; i++) {
      /* display the rank */
      if (file(i) === 0) {
        s += ' ' + '87654321'[rank(i)] + ' |'
      }

      /* empty piece */
      if (board[i] == null) {
        s += ' . '
      } else {
        var piece = board[i].type
        var color = board[i].color
        var symbol = color === WHITE ? piece.toUpperCase() : piece.toLowerCase()
        s += ' ' + symbol + ' '
      }

      if ((i + 1) & 0x88) {
        s += '|\n'
        i += 8
      }
    }
    s += '   +------------------------+\n'
    s += '     a  b  c  d  e  f  g  h\n'

    return s
  }

  // convert a move from Standard Algebraic Notation (SAN) to 0x88 coordinates
  function move_from_san(move, sloppy) {
    // strip off any move decorations: e.g Nf3+?!
    var clean_move = stripped_san(move)

    // if we're using the sloppy parser run a regex to grab piece, to, and from
    // this should parse invalid SAN like: Pe2-e4, Rc1c4, Qf3xf7
    if (sloppy) {
      var matches = clean_move.match(
        /([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/
      )
      if (matches) {
        var piece = matches[1]
        var from = matches[2]
        var to = matches[3]
        var promotion = matches[4]
      }
    }

    var moves = generate_moves()
    for (var i = 0, len = moves.length; i < len; i++) {
      // try the strict parser first, then the sloppy parser if requested
      // by the user
      if (
        clean_move === stripped_san(move_to_san(moves[i])) ||
        (sloppy && clean_move === stripped_san(move_to_san(moves[i], true)))
      ) {
        return moves[i]
      } else {
        if (
          matches &&
          (!piece || piece.toLowerCase() == moves[i].piece) &&
          SQUARES[from] == moves[i].from &&
          SQUARES[to] == moves[i].to &&
          (!promotion || promotion.toLowerCase() == moves[i].promotion)
        ) {
          return moves[i]
        }
      }
    }

    return null
  }

  /*****************************************************************************
   * UTILITY FUNCTIONS
   ****************************************************************************/
  function rank(i) {
    return i >> 4
  }

  function file(i) {
    return i & 15
  }

  function algebraic(i) {
    var f = file(i),
      r = rank(i)
    return 'abcdefgh'.substring(f, f + 1) + '87654321'.substring(r, r + 1)
  }

  function swap_color(c) {
    return c === WHITE ? BLACK : WHITE
  }

  function is_digit(c) {
    return '0123456789'.indexOf(c) !== -1
  }

  /* pretty = external move object */
  function make_pretty(ugly_move) {
    var move = clone(ugly_move)
    move.san = move_to_san(move, false)
    move.to = algebraic(move.to)
    move.from = algebraic(move.from)

    var flags = ''

    for (var flag in BITS) {
      if (BITS[flag] & move.flags) {
        flags += FLAGS[flag]
      }
    }
    move.flags = flags

    return move
  }

  function clone(obj) {
    var dupe = obj instanceof Array ? [] : {}

    for (var property in obj) {
      if (typeof property === 'object') {
        dupe[property] = clone(obj[property])
      } else {
        dupe[property] = obj[property]
      }
    }

    return dupe
  }

  function trim(str) {
    return str.replace(/^\s+|\s+$/g, '')
  }

  /*****************************************************************************
   * DEBUGGING UTILITIES
   ****************************************************************************/
  function perft(depth) {
    var moves = generate_moves({ legal: false })
    var nodes = 0
    var color = turn

    for (var i = 0, len = moves.length; i < len; i++) {
      make_move(moves[i])
      if (!king_attacked(color)) {
        if (depth - 1 > 0) {
          var child_nodes = perft(depth - 1)
          nodes += child_nodes
        } else {
          nodes++
        }
      }
      undo_move()
    }

    return nodes
  }

  return {
    /***************************************************************************
     * PUBLIC CONSTANTS (is there a better way to do this?)
     **************************************************************************/
    WHITE: WHITE,
    BLACK: BLACK,
    PAWN: PAWN,
    KNIGHT: KNIGHT,
    BISHOP: BISHOP,
    ROOK: ROOK,
    QUEEN: QUEEN,
    KING: KING,
    SQUARES: (function() {
      /* from the ECMA-262 spec (section 12.6.4):
       * "The mechanics of enumerating the properties ... is
       * implementation dependent"
       * so: for (var sq in SQUARES) { keys.push(sq); } might not be
       * ordered correctly
       */
      var keys = []
      for (var i = SQUARES.a8; i <= SQUARES.h1; i++) {
        if (i & 0x88) {
          i += 7
          continue
        }
        keys.push(algebraic(i))
      }
      return keys
    })(),
    FLAGS: FLAGS,

    /***************************************************************************
     * PUBLIC API
     **************************************************************************/
    load: function(fen) {
      return load(fen)
    },

    reset: function() {
      return reset()
    },

    moves: function(options) {
      /* The internal representation of a chess move is in 0x88 format, and
       * not meant to be human-readable.  The code below converts the 0x88
       * square coordinates to algebraic coordinates.  It also prunes an
       * unnecessary move keys resulting from a verbose call.
       */

      var ugly_moves = generate_moves(options)
      var moves = []

      for (var i = 0, len = ugly_moves.length; i < len; i++) {
        /* does the user want a full move object (most likely not), or just
         * SAN
         */
        if (
          typeof options !== 'undefined' &&
          'verbose' in options &&
          options.verbose
        ) {
          moves.push(make_pretty(ugly_moves[i]))
        } else {
          moves.push(move_to_san(ugly_moves[i], false))
        }
      }

      return moves
    },

    in_check: function() {
      return in_check()
    },

    in_checkmate: function() {
      return in_checkmate()
    },

    in_stalemate: function() {
      return in_stalemate()
    },

    in_draw: function() {
      return (
        half_moves >= 100 ||
        in_stalemate() ||
        insufficient_material() ||
        in_threefold_repetition()
      )
    },

    insufficient_material: function() {
      return insufficient_material()
    },

    in_threefold_repetition: function() {
      return in_threefold_repetition()
    },

    game_over: function() {
      return (
        half_moves >= 100 ||
        in_checkmate() ||
        in_stalemate() ||
        insufficient_material() ||
        in_threefold_repetition()
      )
    },

    validate_fen: function(fen) {
      return validate_fen(fen)
    },

    fen: function() {
      return generate_fen()
    },

    board: function() {
      var output = [],
        row = []

      for (var i = SQUARES.a8; i <= SQUARES.h1; i++) {
        if (board[i] == null) {
          row.push(null)
        } else {
          row.push({ type: board[i].type, color: board[i].color })
        }
        if ((i + 1) & 0x88) {
          output.push(row)
          row = []
          i += 8
        }
      }

      return output
    },

    pgn: function(options) {
      /* using the specification from http://www.chessclub.com/help/PGN-spec
       * example for html usage: .pgn({ max_width: 72, newline_char: "<br />" })
       */
      var newline =
        typeof options === 'object' && typeof options.newline_char === 'string'
          ? options.newline_char
          : '\n'
      var max_width =
        typeof options === 'object' && typeof options.max_width === 'number'
          ? options.max_width
          : 0
      var result = []
      var header_exists = false

      /* add the PGN header headerrmation */
      for (var i in header) {
        /* TODO: order of enumerated properties in header object is not
         * guaranteed, see ECMA-262 spec (section 12.6.4)
         */
        result.push('[' + i + ' "' + header[i] + '"]' + newline)
        header_exists = true
      }

      if (header_exists && history.length) {
        result.push(newline)
      }

      /* pop all of history onto reversed_history */
      var reversed_history = []
      while (history.length > 0) {
        reversed_history.push(undo_move())
      }

      var moves = []
      var move_string = ''

      /* build the list of moves.  a move_string looks like: "3. e3 e6" */
      while (reversed_history.length > 0) {
        var move = reversed_history.pop()

        /* if the position started with black to move, start PGN with 1. ... */
        if (!history.length && move.color === 'b') {
          move_string = move_number + '. ...'
        } else if (move.color === 'w') {
          /* store the previous generated move_string if we have one */
          if (move_string.length) {
            moves.push(move_string)
          }
          move_string = move_number + '.'
        }

        move_string = move_string + ' ' + move_to_san(move, false)
        make_move(move)
      }

      /* are there any other leftover moves? */
      if (move_string.length) {
        moves.push(move_string)
      }

      /* is there a result? */
      if (typeof header.Result !== 'undefined') {
        moves.push(header.Result)
      }

      /* history should be back to what is was before we started generating PGN,
       * so join together moves
       */
      if (max_width === 0) {
        return result.join('') + moves.join(' ')
      }

      /* wrap the PGN output at max_width */
      var current_width = 0
      for (var i = 0; i < moves.length; i++) {
        /* if the current move will push past max_width */
        if (current_width + moves[i].length > max_width && i !== 0) {
          /* don't end the line with whitespace */
          if (result[result.length - 1] === ' ') {
            result.pop()
          }

          result.push(newline)
          current_width = 0
        } else if (i !== 0) {
          result.push(' ')
          current_width++
        }
        result.push(moves[i])
        current_width += moves[i].length
      }

      return result.join('')
    },

    load_pgn: function(pgn, options) {
      // allow the user to specify the sloppy move parser to work around over
      // disambiguation bugs in Fritz and Chessbase
      var sloppy =
        typeof options !== 'undefined' && 'sloppy' in options
          ? options.sloppy
          : false

      function mask(str) {
        return str.replace(/\\/g, '\\')
      }

      function has_keys(object) {
        for (var key in object) {
          return true
        }
        return false
      }

      function parse_pgn_header(header, options) {
        var newline_char =
          typeof options === 'object' &&
          typeof options.newline_char === 'string'
            ? options.newline_char
            : '\r?\n'
        var header_obj = {}
        var headers = header.split(new RegExp(mask(newline_char)))
        var key = ''
        var value = ''

        for (var i = 0; i < headers.length; i++) {
          key = headers[i].replace(/^\[([A-Z][A-Za-z]*)\s.*\]$/, '$1')
          value = headers[i].replace(/^\[[A-Za-z]+\s"(.*)"\]$/, '$1')
          if (trim(key).length > 0) {
            header_obj[key] = value
          }
        }

        return header_obj
      }

      var newline_char =
        typeof options === 'object' && typeof options.newline_char === 'string'
          ? options.newline_char
          : '\r?\n'

      // RegExp to split header. Takes advantage of the fact that header and movetext
      // will always have a blank line between them (ie, two newline_char's).
      // With default newline_char, will equal: /^(\[((?:\r?\n)|.)*\])(?:\r?\n){2}/
      var header_regex = new RegExp(
        '^(\\[((?:' +
          mask(newline_char) +
          ')|.)*\\])' +
          '(?:' +
          mask(newline_char) +
          '){2}'
      )

      // If no header given, begin with moves.
      var header_string = header_regex.test(pgn)
        ? header_regex.exec(pgn)[1]
        : ''

      // Put the board in the starting position
      reset()

      /* parse PGN header */
      var headers = parse_pgn_header(header_string, options)
      for (var key in headers) {
        set_header([key, headers[key]])
      }

      /* load the starting position indicated by [Setup '1'] and
       * [FEN position] */
      if (headers['SetUp'] === '1') {
        if (!('FEN' in headers && load(headers['FEN'], true))) {
          // second argument to load: don't clear the headers
          return false
        }
      }

      /* delete header to get the moves */
      var ms = pgn
        .replace(header_string, '')
        .replace(new RegExp(mask(newline_char), 'g'), ' ')

      /* delete comments */
      ms = ms.replace(/(\{[^}]+\})+?/g, '')

      /* delete recursive annotation variations */
      var rav_regex = /(\([^\(\)]+\))+?/g
      while (rav_regex.test(ms)) {
        ms = ms.replace(rav_regex, '')
      }

      /* delete move numbers */
      ms = ms.replace(/\d+\.(\.\.)?/g, '')

      /* delete ... indicating black to move */
      ms = ms.replace(/\.\.\./g, '')

      /* delete numeric annotation glyphs */
      ms = ms.replace(/\$\d+/g, '')

      /* trim and get array of moves */
      var moves = trim(ms).split(new RegExp(/\s+/))

      /* delete empty entries */
      moves = moves
        .join(',')
        .replace(/,,+/g, ',')
        .split(',')
      var move = ''

      for (var half_move = 0; half_move < moves.length - 1; half_move++) {
        move = move_from_san(moves[half_move], sloppy)

        /* move not possible! (don't clear the board to examine to show the
         * latest valid position)
         */
        if (move == null) {
          return false
        } else {
          make_move(move)
        }
      }

      /* examine last move */
      move = moves[moves.length - 1]
      if (POSSIBLE_RESULTS.indexOf(move) > -1) {
        if (has_keys(header) && typeof header.Result === 'undefined') {
          set_header(['Result', move])
        }
      } else {
        move = move_from_san(move, sloppy)
        if (move == null) {
          return false
        } else {
          make_move(move)
        }
      }
      return true
    },

    header: function() {
      return set_header(arguments)
    },

    ascii: function() {
      return ascii()
    },

    turn: function() {
      return turn
    },

    move: function(move, options) {
      /* The move function can be called with in the following parameters:
       *
       * .move('Nxb7')      <- where 'move' is a case-sensitive SAN string
       *
       * .move({ from: 'h7', <- where the 'move' is a move object (additional
       *         to :'h8',      fields are ignored)
       *         promotion: 'q',
       *      })
       */

      // allow the user to specify the sloppy move parser to work around over
      // disambiguation bugs in Fritz and Chessbase
      var sloppy =
        typeof options !== 'undefined' && 'sloppy' in options
          ? options.sloppy
          : false

      var move_obj = null

      if (typeof move === 'string') {
        move_obj = move_from_san(move, sloppy)
      } else if (typeof move === 'object') {
        var moves = generate_moves()

        /* convert the pretty move object to an ugly move object */
        for (var i = 0, len = moves.length; i < len; i++) {
          if (
            move.from === algebraic(moves[i].from) &&
            move.to === algebraic(moves[i].to) &&
            (!('promotion' in moves[i]) ||
              move.promotion === moves[i].promotion)
          ) {
            move_obj = moves[i]
            break
          }
        }
      }

      /* failed to find move */
      if (!move_obj) {
        return null
      }

      /* need to make a copy of move because we can't generate SAN after the
       * move is made
       */
      var pretty_move = make_pretty(move_obj)

      make_move(move_obj)

      return pretty_move
    },

    undo: function() {
      var move = undo_move()
      return move ? make_pretty(move) : null
    },

    clear: function() {
      return clear()
    },

    put: function(piece, square) {
      return put(piece, square)
    },

    get: function(square) {
      return get(square)
    },

    remove: function(square) {
      return remove(square)
    },

    perft: function(depth) {
      return perft(depth)
    },

    square_color: function(square) {
      if (square in SQUARES) {
        var sq_0x88 = SQUARES[square]
        return (rank(sq_0x88) + file(sq_0x88)) % 2 === 0 ? 'light' : 'dark'
      }

      return null
    },

    history: function(options) {
      var reversed_history = []
      var move_history = []
      var verbose =
        typeof options !== 'undefined' &&
        'verbose' in options &&
        options.verbose

      while (history.length > 0) {
        reversed_history.push(undo_move())
      }

      while (reversed_history.length > 0) {
        var move = reversed_history.pop()
        if (verbose) {
          move_history.push(make_pretty(move))
        } else {
          move_history.push(move_to_san(move))
        }
        make_move(move)
      }

      return move_history
    }
  }
}

/* export Chess object if using node or any other CommonJS compatible
 * environment */
if (typeof exports !== 'undefined') exports.Chess = Chess
/* export Chess object for any RequireJS compatible environment */
if (typeof define !== 'undefined')
  define(function() {
    return Chess
  })

return Chess})();
const PIECES={"b":"<g id=\"black-bishop\" class=\"black bishop\" fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2zm6-4c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2zM25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z\" fill=\"#000\" stroke-linecap=\"butt\"/><path d=\"M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5\" stroke=\"#fff\" stroke-linejoin=\"miter\"/></g>","k":"<g id=\"black-king\" class=\"black king\" fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22.5 11.63V6\" stroke-linejoin=\"miter\"/><path d=\"M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5\" fill=\"#000\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"/><path d=\"M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z\" fill=\"#000\"/><path d=\"M20 8h5\" stroke-linejoin=\"miter\"/><path d=\"M32 29.5s8.5-4 6.03-9.65C34.15 14 25 18 22.5 24.5l.01 2.1-.01-2.1C20 18 9.906 14 6.997 19.85c-2.497 5.65 4.853 9 4.853 9M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0\" stroke=\"#fff\"/></g>","n":"<g id=\"black-knight\" class=\"black knight\" fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M 22,10 C 32.5,11 38.5,18 38,39 L 15,39 C 15,30 25,32.5 23,18\" style=\"fill:#000000; stroke:#000000;\"/><path d=\"M 24,18 C 24.38,20.91 18.45,25.37 16,27 C 13,29 13.18,31.34 11,31 C 9.958,30.06 12.41,27.96 11,28 C 10,28 11.19,29.23 10,30 C 9,30 5.997,31 6,26 C 6,24 12,14 12,14 C 12,14 13.89,12.1 14,10.5 C 13.27,9.506 13.5,8.5 13.5,7.5 C 14.5,6.5 16.5,10 16.5,10 L 18.5,10 C 18.5,10 19.28,8.008 21,7 C 22,7 22,10 22,10\" style=\"fill:#000000; stroke:#000000;\"/><path d=\"M 9.5 25.5 A 0.5 0.5 0 1 1 8.5,25.5 A 0.5 0.5 0 1 1 9.5 25.5 z\" style=\"fill:#ececec; stroke:#ececec;\"/><path d=\"M 15 15.5 A 0.5 1.5 0 1 1 14,15.5 A 0.5 1.5 0 1 1 15 15.5 z\" transform=\"matrix(0.866,0.5,-0.5,0.866,9.693,-5.173)\" style=\"fill:#ececec; stroke:#ececec;\"/><path d=\"M 24.55,10.4 L 24.1,11.85 L 24.6,12 C 27.75,13 30.25,14.49 32.5,18.75 C 34.75,23.01 35.75,29.06 35.25,39 L 35.2,39.5 L 37.45,39.5 L 37.5,39 C 38,28.94 36.62,22.15 34.25,17.66 C 31.88,13.17 28.46,11.02 25.06,10.5 L 24.55,10.4 z \" style=\"fill:#ececec; stroke:none;\"/></g>","p":"<g id=\"black-pawn\" class=\"black pawn\"><path d=\"M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z\" fill=\"#000\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></g>","q":"<g id=\"black-queen\" class=\"black queen\" fill=\"#000\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g fill=\"#000\" stroke=\"none\"><circle cx=\"6\" cy=\"12\" r=\"2.75\"/><circle cx=\"14\" cy=\"9\" r=\"2.75\"/><circle cx=\"22.5\" cy=\"8\" r=\"2.75\"/><circle cx=\"31\" cy=\"9\" r=\"2.75\"/><circle cx=\"39\" cy=\"12\" r=\"2.75\"/></g><path d=\"M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26zM9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z\" stroke-linecap=\"butt\"/><path d=\"M11 38.5a35 35 1 0 0 23 0\" fill=\"none\" stroke-linecap=\"butt\"/><path d=\"M11 29a35 35 1 0 1 23 0M12.5 31.5h20M11.5 34.5a35 35 1 0 0 22 0M10.5 37.5a35 35 1 0 0 24 0\" fill=\"none\" stroke=\"#fff\"/></g>","r":"<g id=\"black-rook\" class=\"black rook\" fill=\"#000\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 39h27v-3H9v3zM12.5 32l1.5-2.5h17l1.5 2.5h-20zM12 36v-4h21v4H12z\" stroke-linecap=\"butt\"/><path d=\"M14 29.5v-13h17v13H14z\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"/><path d=\"M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z\" stroke-linecap=\"butt\"/><path d=\"M12 35.5h21M13 31.5h19M14 29.5h17M14 16.5h17M11 14h23\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1\" stroke-linejoin=\"miter\"/></g>","B":"<g id=\"white-bishop\" class=\"white bishop\" fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g fill=\"#fff\" stroke-linecap=\"butt\"><path d=\"M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2zM15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2zM25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z\"/></g><path d=\"M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5\" stroke-linejoin=\"miter\"/></g>","K":"<g id=\"white-king\" class=\"white king\" fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22.5 11.63V6M20 8h5\" stroke-linejoin=\"miter\"/><path d=\"M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5\" fill=\"#fff\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"/><path d=\"M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z\" fill=\"#fff\"/><path d=\"M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0\"/></g>","N":"<g id=\"white-knight\" class=\"white knight\" fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M 22,10 C 32.5,11 38.5,18 38,39 L 15,39 C 15,30 25,32.5 23,18\" style=\"fill:#ffffff; stroke:#000000;\"/><path d=\"M 24,18 C 24.38,20.91 18.45,25.37 16,27 C 13,29 13.18,31.34 11,31 C 9.958,30.06 12.41,27.96 11,28 C 10,28 11.19,29.23 10,30 C 9,30 5.997,31 6,26 C 6,24 12,14 12,14 C 12,14 13.89,12.1 14,10.5 C 13.27,9.506 13.5,8.5 13.5,7.5 C 14.5,6.5 16.5,10 16.5,10 L 18.5,10 C 18.5,10 19.28,8.008 21,7 C 22,7 22,10 22,10\" style=\"fill:#ffffff; stroke:#000000;\"/><path d=\"M 9.5 25.5 A 0.5 0.5 0 1 1 8.5,25.5 A 0.5 0.5 0 1 1 9.5 25.5 z\" style=\"fill:#000000; stroke:#000000;\"/><path d=\"M 15 15.5 A 0.5 1.5 0 1 1 14,15.5 A 0.5 1.5 0 1 1 15 15.5 z\" transform=\"matrix(0.866,0.5,-0.5,0.866,9.693,-5.173)\" style=\"fill:#000000; stroke:#000000;\"/></g>","P":"<g id=\"white-pawn\" class=\"white pawn\"><path d=\"M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></g>","Q":"<g id=\"white-queen\" class=\"white queen\" fill=\"#fff\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM24.5 7.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM16 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM33 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0z\"/><path d=\"M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12zM9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z\" stroke-linecap=\"butt\"/><path d=\"M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0\" fill=\"none\"/></g>","R":"<g id=\"white-rook\" class=\"white rook\" fill=\"#fff\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5\" stroke-linecap=\"butt\"/><path d=\"M34 14l-3 3H14l-3-3\"/><path d=\"M31 17v12.5H14V17\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"/><path d=\"M31 29.5l1.5 2.5h-20l1.5-2.5\"/><path d=\"M11 14h23\" fill=\"none\" stroke-linejoin=\"miter\"/></g>"},T={"en":{"arrive":"Your friend was scrolling. Then this popped up.","demo":"You are scrolling. Keep going.","temps":"Your friend found it in {0} s. You?","rate":"This one got your friend. Can you do better?","reprend":"And the feed goes on.","entre_r":"Between two reels","entre_t":"Between two TikToks","je":"I found it in {0} s. You?","trouves":"Can you find it?","promo2":"Elofeed slips a chess puzzle between your reels and TikToks.","a_toi":"Your move.","non":"Not quite. Try again.","en":"Found in {0} s.","gagne":"Faster than your friend. Tell them.","perdu":"Your friend was faster. This time.","solu":"That was the solution.","indice":"This piece moves.","promo":"Elofeed slips a chess puzzle between your reels.","bientot":"Coming to Android","testeurs":"Become a tester (Android)","sortie":"Get it on Google Play","toi":"You","ami":"Your friend","sec":"{0} s","gratuit":"Free, no account needed.","copie":"Link copied","erreur":"Could not load the puzzle. Check your connection.","mat":"Mate in {0}","best":"Find the best move","blancs":"White to move, rated {0}","noirs":"Black to move, rated {0}","bindice":"Hint","bsolution":"Solution","swipe":"Swipe up","defier":"Challenge a friend","continue":"Good eye, keep going!","bien":"Nice one!","echecmat":"Checkmate!","indep":"Independent app, not affiliated with Instagram or Meta.","lichess":"Puzzles: Lichess.org database (public domain)."},"fr":{"arrive":"Ton ami scrollait. Et là, ça a débarqué.","demo":"Tu scrolles. Continue.","temps":"Ton ami l'a trouvé en {0} s. Et toi ?","rate":"Il a eu ton ami. Tu fais mieux ?","reprend":"Et ton fil reprend.","entre_r":"Entre deux réels","entre_t":"Entre deux TikTok","je":"Je l'ai trouvé en {0} s. Et toi ?","trouves":"Tu trouves ?","promo2":"Elofeed glisse un problème d'échecs entre tes réels et tes TikTok.","a_toi":"À toi de jouer.","non":"Pas tout à fait. Cherche encore.","en":"Trouvé en {0} s.","gagne":"Plus rapide que ton ami. Dis-lui.","perdu":"Ton ami a été plus rapide. Cette fois.","solu":"Voilà la solution.","indice":"C'est cette pièce qui joue.","promo":"Elofeed glisse un problème d'échecs entre tes réels.","bientot":"Bientôt sur Android","testeurs":"Devenir testeur (Android)","sortie":"Télécharger sur Google Play","toi":"Toi","ami":"Ton ami","sec":"{0} s","gratuit":"Gratuit, sans compte.","copie":"Lien copié","erreur":"Le problème ne s'est pas chargé. Vérifie ta connexion.","mat":"Mat en {0}","best":"Trouve le meilleur coup","blancs":"Trait aux blancs, problème à {0}","noirs":"Trait aux noirs, problème à {0}","bindice":"Indice","bsolution":"Solution","swipe":"Balaye vers le haut","defier":"Défier un ami","continue":"Bien vu, continue !","bien":"Bien joué !","echecmat":"Échec et mat !","indep":"Appli indépendante, non affiliée à Instagram ni Meta.","lichess":"Problèmes : base Lichess.org (domaine public)."},"es":{"arrive":"Tu amigo hacía scroll. Y entonces apareció esto.","demo":"Haces scroll. Sigue.","temps":"Tu amigo lo encontró en {0} s. ¿Y tú?","rate":"Este pudo con tu amigo. ¿Lo haces mejor?","reprend":"Y tu feed sigue.","entre_r":"Entre dos reels","entre_t":"Entre dos TikToks","je":"Lo encontré en {0} s. ¿Y tú?","trouves":"¿Lo encuentras?","promo2":"Elofeed mete un problema de ajedrez entre tus reels y TikToks.","a_toi":"Te toca mover.","non":"No del todo. Prueba otra vez.","en":"Resuelto en {0} s.","gagne":"Más rápido que tu amigo. Díselo.","perdu":"Tu amigo fue más rápido. Esta vez.","solu":"Esa era la solución.","indice":"Se mueve esta pieza.","promo":"Elofeed mete un problema de ajedrez entre tus reels.","bientot":"Pronto en Android","testeurs":"Ser tester (Android)","sortie":"Descargar en Google Play","toi":"Tú","ami":"Tu amigo","sec":"{0} s","gratuit":"Gratis y sin cuenta.","copie":"Enlace copiado","erreur":"No se pudo cargar el problema. Revisa tu conexión.","mat":"Mate en {0}","best":"Encuentra la mejor jugada","blancs":"Juegan blancas, problema de {0}","noirs":"Juegan negras, problema de {0}","bindice":"Pista","bsolution":"Solución","swipe":"Desliza hacia arriba","defier":"Reta a un amigo","continue":"¡Buen ojo, sigue!","bien":"¡Bien jugado!","echecmat":"¡Jaque mate!","indep":"App independiente, no afiliada a Instagram ni Meta.","lichess":"Problemas: base de datos de Lichess.org (dominio público)."},"pt":{"arrive":"Seu amigo estava rolando o feed. Aí apareceu isto.","demo":"Você está rolando o feed. Continue.","temps":"Seu amigo achou em {0} s. E você?","rate":"Esse pegou seu amigo. Você faz melhor?","reprend":"E o feed continua.","entre_r":"Entre dois reels","entre_t":"Entre dois TikToks","je":"Achei em {0} s. E você?","trouves":"Você acha?","promo2":"O Elofeed coloca um problema de xadrez entre seus reels e TikToks.","a_toi":"Sua vez de jogar.","non":"Quase. Tente de novo.","en":"Resolvido em {0} s.","gagne":"Mais rápido que seu amigo. Conte para ele.","perdu":"Seu amigo foi mais rápido. Desta vez.","solu":"Essa era a solução.","indice":"É esta peça que joga.","promo":"O Elofeed coloca um problema de xadrez entre seus reels.","bientot":"Em breve no Android","testeurs":"Ser testador (Android)","sortie":"Baixar no Google Play","toi":"Você","ami":"Seu amigo","sec":"{0} s","gratuit":"Grátis e sem conta.","copie":"Link copiado","erreur":"Não foi possível carregar o problema. Confira sua conexão.","mat":"Mate em {0}","best":"Ache o melhor lance","blancs":"Brancas jogam, problema de {0}","noirs":"Pretas jogam, problema de {0}","bindice":"Dica","bsolution":"Solução","swipe":"Deslize para cima","defier":"Desafiar um amigo","continue":"Bom olho, continue!","bien":"Boa jogada!","echecmat":"Xeque-mate!","indep":"App independente, sem vínculo com Instagram ou Meta.","lichess":"Problemas: base do Lichess.org (domínio público)."},"de":{"arrive":"Dein Freund hat gescrollt. Dann tauchte das auf.","demo":"Du scrollst. Mach weiter.","temps":"Dein Freund hat es in {0} s gefunden. Und du?","rate":"Daran ist dein Freund gescheitert. Schaffst du es?","reprend":"Und dein Feed geht weiter.","entre_r":"Zwischen zwei Reels","entre_t":"Zwischen zwei TikToks","je":"Ich habe es in {0} s gefunden. Und du?","trouves":"Findest du es?","promo2":"Elofeed schiebt eine Schachaufgabe zwischen deine Reels und TikToks.","a_toi":"Du bist am Zug.","non":"Nicht ganz. Versuch es noch mal.","en":"In {0} s gefunden.","gagne":"Schneller als dein Freund. Sag es ihm.","perdu":"Dein Freund war schneller. Diesmal.","solu":"Das war die Lösung.","indice":"Diese Figur zieht.","promo":"Elofeed schiebt eine Schachaufgabe zwischen deine Reels.","bientot":"Bald für Android","testeurs":"Tester werden (Android)","sortie":"Bei Google Play laden","toi":"Du","ami":"Dein Freund","sec":"{0} s","gratuit":"Kostenlos, ohne Konto.","copie":"Link kopiert","erreur":"Die Aufgabe konnte nicht geladen werden. Prüfe deine Verbindung.","mat":"Matt in {0}","best":"Finde den besten Zug","blancs":"Weiß am Zug, Aufgabe mit {0}","noirs":"Schwarz am Zug, Aufgabe mit {0}","bindice":"Tipp","bsolution":"Lösung","swipe":"Nach oben wischen","defier":"Freund herausfordern","continue":"Gut gesehen, weiter so!","bien":"Gut gespielt!","echecmat":"Schachmatt!","indep":"Unabhängige App, nicht mit Instagram oder Meta verbunden.","lichess":"Aufgaben: Datenbank von Lichess.org (gemeinfrei)."},"it":{"arrive":"Il tuo amico scrollava. Poi è spuntato questo.","demo":"Stai scrollando. Continua.","temps":"Il tuo amico l'ha trovata in {0} s. E tu?","rate":"Questo ha fregato il tuo amico. Sai fare meglio?","reprend":"E il feed riparte.","entre_r":"Tra due reel","entre_t":"Tra due TikTok","je":"L'ho trovata in {0} s. E tu?","trouves":"La trovi?","promo2":"Elofeed infila un problema di scacchi tra i tuoi reel e TikTok.","a_toi":"Tocca a te.","non":"Non proprio. Riprova.","en":"Trovata in {0} s.","gagne":"Più veloce del tuo amico. Diglielo.","perdu":"Il tuo amico è stato più veloce. Stavolta.","solu":"Ecco la soluzione.","indice":"Muove questo pezzo.","promo":"Elofeed infila un problema di scacchi tra i tuoi reel.","bientot":"Presto su Android","testeurs":"Diventa tester (Android)","sortie":"Scarica da Google Play","toi":"Tu","ami":"Il tuo amico","sec":"{0} s","gratuit":"Gratis, senza account.","copie":"Link copiato","erreur":"Impossibile caricare il problema. Controlla la connessione.","mat":"Matto in {0}","best":"Trova la mossa migliore","blancs":"Muove il Bianco, problema da {0}","noirs":"Muove il Nero, problema da {0}","bindice":"Aiuto","bsolution":"Soluzione","swipe":"Scorri verso l’alto","defier":"Sfida un amico","continue":"Bel colpo d’occhio, continua!","bien":"Ben giocato!","echecmat":"Scacco matto!","indep":"App indipendente, non affiliata a Instagram né Meta.","lichess":"Problemi: database di Lichess.org (pubblico dominio)."},"tr":{"arrive":"Arkadaşın akışta geziniyordu. Sonra bu çıktı.","demo":"Akışta geziniyorsun. Devam et.","temps":"Arkadaşın {0} saniyede buldu. Ya sen?","rate":"Arkadaşın bunu çözemedi. Sen yapabilir misin?","reprend":"Ve akış devam ediyor.","entre_r":"İki reels arasında","entre_t":"İki TikTok arasında","je":"{0} saniyede buldum. Ya sen?","trouves":"Bulabilir misin?","promo2":"Elofeed, reels ve TikTok'larının arasına bir satranç bulmacası koyar.","a_toi":"Hamle sende.","non":"Tam değil. Tekrar dene.","en":"{0} saniyede buldun.","gagne":"Arkadaşından hızlısın. Ona söyle.","perdu":"Arkadaşın daha hızlıydı. Bu seferlik.","solu":"Çözüm buydu.","indice":"Bu taş oynar.","promo":"Elofeed, reels'lerinin arasına bir satranç bulmacası koyar.","bientot":"Yakında Android'de","testeurs":"Test kullanıcısı ol (Android)","sortie":"Google Play'den indir","toi":"Sen","ami":"Arkadaşın","sec":"{0} sn","gratuit":"Ücretsiz, hesap gerekmez.","copie":"Bağlantı kopyalandı","erreur":"Bulmaca yüklenemedi. Bağlantını kontrol et.","mat":"{0} hamlede mat","best":"En iyi hamleyi bul","blancs":"Sıra beyazda, bulmaca seviyesi {0}","noirs":"Sıra siyahta, bulmaca seviyesi {0}","bindice":"İpucu","bsolution":"Çözüm","swipe":"Yukarı kaydır","defier":"Arkadaşına meydan oku","continue":"İyi gördün, devam et!","bien":"İyi oynadın!","echecmat":"Şah mat!","indep":"Bağımsız uygulama; Instagram veya Meta ile bağlantısı yoktur.","lichess":"Bulmacalar: Lichess.org veritabanı (kamu malı)."},"id":{"arrive":"Temanmu lagi scroll. Lalu ini muncul.","demo":"Kamu lagi scroll. Teruskan.","temps":"Temanmu menemukannya dalam {0} dtk. Kamu?","rate":"Temanmu gagal di sini. Bisa lebih baik?","reprend":"Dan feed-mu lanjut lagi.","entre_r":"Di antara dua reels","entre_t":"Di antara dua TikTok","je":"Aku ketemu dalam {0} dtk. Kamu?","trouves":"Bisa menemukannya?","promo2":"Elofeed menyelipkan puzzle catur di antara reels dan TikTok-mu.","a_toi":"Giliranmu melangkah.","non":"Belum tepat. Coba lagi.","en":"Ketemu dalam {0} dtk.","gagne":"Lebih cepat dari temanmu. Beri tahu dia.","perdu":"Temanmu lebih cepat. Kali ini.","solu":"Itu solusinya.","indice":"Bidak ini yang jalan.","promo":"Elofeed menyelipkan puzzle catur di antara reels-mu.","bientot":"Segera di Android","testeurs":"Jadi penguji (Android)","sortie":"Unduh di Google Play","toi":"Kamu","ami":"Temanmu","sec":"{0} dtk","gratuit":"Gratis, tanpa akun.","copie":"Tautan disalin","erreur":"Puzzle gagal dimuat. Periksa koneksimu.","mat":"Mat dalam {0}","best":"Temukan langkah terbaik","blancs":"Giliran putih, puzzle {0}","noirs":"Giliran hitam, puzzle {0}","bindice":"Petunjuk","bsolution":"Solusi","swipe":"Geser ke atas","defier":"Tantang teman","continue":"Jeli, lanjutkan!","bien":"Bagus!","echecmat":"Skakmat!","indep":"Aplikasi independen, tidak berafiliasi dengan Instagram atau Meta.","lichess":"Puzzle: basis data Lichess.org (domain publik)."},"hi":{"arrive":"तुम्हारा दोस्त स्क्रॉल कर रहा था। तभी यह आ गया।","demo":"तुम स्क्रॉल कर रहे हो। चलते रहो।","temps":"तुम्हारे दोस्त ने {0} सेकंड में हल किया। और तुम?","rate":"यह तुम्हारे दोस्त से नहीं हुआ। तुम कर लोगे?","reprend":"और फ़ीड आगे चलती है।","entre_r":"दो रील्स के बीच","entre_t":"दो TikTok के बीच","je":"मुझे {0} सेकंड लगे। और तुम्हें?","trouves":"ढूँढ पाओगे?","promo2":"Elofeed तुम्हारी रील्स और TikTok के बीच एक शतरंज पहेली रखता है।","a_toi":"तुम्हारी चाल।","non":"बिल्कुल नहीं। फिर कोशिश करो।","en":"{0} सेकंड में हल किया।","gagne":"अपने दोस्त से तेज़। उसे बता दो।","perdu":"दोस्त तेज़ निकला। इस बार।","solu":"यही हल था।","indice":"यही मोहरा चलेगा।","promo":"Elofeed तुम्हारी रील्स के बीच एक शतरंज पहेली रखता है।","bientot":"जल्द ही Android पर","testeurs":"टेस्टर बनो (Android)","sortie":"Google Play से पाएँ","toi":"तुम","ami":"तुम्हारा दोस्त","sec":"{0} से.","gratuit":"मुफ़्त, बिना अकाउंट।","copie":"लिंक कॉपी हुआ","erreur":"पहेली लोड नहीं हुई। अपना कनेक्शन जाँचो।","mat":"{0} चाल में मात","best":"सबसे अच्छी चाल ढूँढें","blancs":"सफ़ेद की चाल, पहेली का स्तर {0}","noirs":"काले की चाल, पहेली का स्तर {0}","bindice":"संकेत","bsolution":"हल","swipe":"ऊपर स्वाइप करें","defier":"दोस्त को चुनौती दें","continue":"सही देखा, आगे बढ़ें!","bien":"बहुत बढ़िया!","echecmat":"शह और मात!","indep":"स्वतंत्र ऐप, Instagram या Meta से संबद्ध नहीं।","lichess":"पहेलियाँ: Lichess.org डेटाबेस (सार्वजनिक डोमेन)।"},"ru":{"arrive":"Друг листал ленту. И тут появилось это.","demo":"Ты листаешь ленту. Продолжай.","temps":"Друг нашёл решение за {0} с. А ты?","rate":"Друг не справился. А ты сможешь?","reprend":"И лента продолжается.","entre_r":"Между двумя Reels","entre_t":"Между двумя TikTok","je":"У меня ушло {0} с. А у тебя?","trouves":"Найдёшь?","promo2":"Elofeed вставляет шахматную задачу между твоими Reels и TikTok.","a_toi":"Твой ход.","non":"Не совсем. Попробуй ещё.","en":"Решено за {0} с.","gagne":"Быстрее друга. Расскажи ему.","perdu":"Друг был быстрее. В этот раз.","solu":"Вот решение.","indice":"Ходит эта фигура.","promo":"Elofeed вставляет шахматную задачу между твоими Reels.","bientot":"Скоро на Android","testeurs":"Стать тестером (Android)","sortie":"Скачать в Google Play","toi":"Ты","ami":"Друг","sec":"{0} с","gratuit":"Бесплатно, без аккаунта.","copie":"Ссылка скопирована","erreur":"Задача не загрузилась. Проверь соединение.","mat":"Мат в {0}","best":"Найди лучший ход","blancs":"Ход белых, задача на {0}","noirs":"Ход чёрных, задача на {0}","bindice":"Подсказка","bsolution":"Решение","swipe":"Смахни вверх","defier":"Бросить вызов другу","continue":"Верно, продолжай!","bien":"Отлично!","echecmat":"Шах и мат!","indep":"Независимое приложение, не связано с Instagram или Meta.","lichess":"Задачи: база Lichess.org (общественное достояние)."},"pl":{"arrive":"Znajomy scrollował. I nagle wyskoczyło to.","demo":"Scrollujesz. Leć dalej.","temps":"Znajomy znalazł to w {0} s. A ty?","rate":"Znajomy poległ. Dasz radę lepiej?","reprend":"A feed leci dalej.","entre_r":"Między dwiema rolkami","entre_t":"Między dwoma TikTokami","je":"Zajęło mi to {0} s. A tobie?","trouves":"Znajdziesz?","promo2":"Elofeed wsuwa zadanie szachowe między twoje rolki i TikToki.","a_toi":"Twój ruch.","non":"Nie całkiem. Spróbuj jeszcze raz.","en":"Znalezione w {0} s.","gagne":"Szybciej niż znajomy. Powiedz mu.","perdu":"Znajomy był szybszy. Tym razem.","solu":"Oto rozwiązanie.","indice":"Rusza się ta figura.","promo":"Elofeed wsuwa zadanie szachowe między twoje rolki.","bientot":"Wkrótce na Androida","testeurs":"Zostań testerem (Android)","sortie":"Pobierz z Google Play","toi":"Ty","ami":"Znajomy","sec":"{0} s","gratuit":"Za darmo, bez konta.","copie":"Link skopiowany","erreur":"Nie udało się wczytać zadania. Sprawdź połączenie.","mat":"Mat w {0}","best":"Znajdź najlepszy ruch","blancs":"Ruch białych, zadanie {0}","noirs":"Ruch czarnych, zadanie {0}","bindice":"Podpowiedź","bsolution":"Rozwiązanie","swipe":"Przesuń w górę","defier":"Rzuć wyzwanie znajomym","continue":"Dobre oko, graj dalej!","bien":"Dobra robota!","echecmat":"Szach i mat!","indep":"Niezależna aplikacja, niepowiązana z Instagramem ani Metą.","lichess":"Zadania: baza Lichess.org (domena publiczna)."},"nl":{"arrive":"Je vriend was aan het scrollen. Toen dook dit op.","demo":"Je bent aan het scrollen. Ga door.","temps":"Je vriend vond het in {0} s. En jij?","rate":"Deze was te sterk voor je vriend. Kun jij het beter?","reprend":"En je feed gaat weer verder.","entre_r":"Tussen twee reels","entre_t":"Tussen twee TikToks","je":"Ik vond het in {0} s. En jij?","trouves":"Vind jij het?","promo2":"Elofeed schuift een schaakpuzzel tussen je reels en TikToks.","a_toi":"Jij bent aan zet.","non":"Niet helemaal. Probeer opnieuw.","en":"Gevonden in {0} s.","gagne":"Sneller dan je vriend. Laat het weten.","perdu":"Je vriend was sneller. Deze keer.","solu":"Dat was de oplossing.","indice":"Dit stuk is aan zet.","promo":"Elofeed schuift een schaakpuzzel tussen je reels.","bientot":"Binnenkort op Android","testeurs":"Word tester (Android)","sortie":"Download via Google Play","toi":"Jij","ami":"Je vriend","sec":"{0} s","gratuit":"Gratis, zonder account.","copie":"Link gekopieerd","erreur":"De puzzel laadt niet. Controleer je verbinding.","mat":"Mat in {0}","best":"Vind de beste zet","blancs":"Wit aan zet, puzzel van {0}","noirs":"Zwart aan zet, puzzel van {0}","bindice":"Hint","bsolution":"Oplossing","swipe":"Veeg omhoog","defier":"Daag een vriend uit","continue":"Goed gezien, ga zo door!","bien":"Goed gespeeld!","echecmat":"Schaakmat!","indep":"Onafhankelijke app, niet verbonden aan Instagram of Meta.","lichess":"Puzzels: database van Lichess.org (publiek domein)."}};
const $=i=>document.getElementById(i),R=window.ELOFEED||{etat:'bientot'};
const L=(navigator.languages||[navigator.language||'en']).map(x=>x.slice(0,2).toLowerCase()).find(x=>T[x])||'en';document.documentElement.lang=L;
const t=(k,...a)=>T[L][k].replace(/\{(\d)\}/g,(m,i)=>a[i]).replace(/ ([?!:;»])/g,L==='fr'?'\u00a0$1':' $1');
const el=(n,c,x)=>{const e=document.createElement(n);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const bd=$('b'),dire=(a,b)=>{$('msg').textContent='';$('msg').append(b?el('b','',a):a);if(b)$('msg').append(b)};
const dessin=(p,blanc)=>{const x=new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45" aria-hidden="true">'+PIECES[blanc?p.toUpperCase():p]+'</svg>','image/svg+xml').documentElement;return document.importNode(x,true)};
// Lien : #identifiant, puis -12 (trouvé en 12 s) ou -x (pas trouvé), puis -t s'il est arrivé dans TikTok
function lien(){const m=/^#([A-Za-z0-9]{3,8})(?:-(\d{1,4}|x))?(-t)?$/.exec(location.hash||(R.apercu?'#'+R.apercu:''));return m?{id:m[1],ami:m[2]===undefined?null:m[2]==='x'?'x':Math.max(1,+m[2]),tt:m[3]||''}:null}
const SEUL='6HOtS';   // problème de démonstration quand on arrive sans lien
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
let tour=0,partage=()=>{},depart=()=>{};
async function charge(id){const f=await fetch('p/'+id.charCodeAt(0).toString(16)+'.json');if(!f.ok)throw 0;const x=(await f.json())[id];if(!x)throw 1;return x}
async function lance(id,ami,defi,tt){
  const moi=++tour;for(const e of[$('indice'),$('solution'),$('h2'),document.querySelector('#boutons .defier')])e.hidden=true;
  $('intro').textContent=t(defi?'arrive':'demo');bd.textContent='';bd.className='';dire('');
  let Z;try{Z=await charge(id)}catch(e){if(moi!==tour)return;if(e===1&&defi)return lance(SEUL,null,false,'');$('defi').textContent=t('erreur');$('quoi').textContent='';return}
  if(moi!==tour)return;
  const[fen,coups,niv,der]=Z,ligne=coups.split(' '),g=new Chess(fen),blanc=g.turn()==='w',n=(ligne.length+1)/2;
  const e=new Chess(fen);ligne.forEach(u=>e.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]||'q'}));const mat=e.in_checkmate(),titre=mat?t('mat',n):t('best');
  $('defi').textContent=!defi?titre:ami==='x'?t('rate'):ami?t('temps',ami):t('trouves');
  $('quoi').className='';for(const k of['defi','quoi'])$(k).style.minHeight='';$('quoi').textContent='';if(defi)$('quoi').append(el('b','',titre));$('quoi').append(el('span','',t(blanc?'blancs':'noirs',niv)));
  const Q={},P={};let i=0,sel=null,occupe=false,fini=false,aide=0,debut=0,drag=null;
  const xy=s=>{let x=s.charCodeAt(0)-97,y=8-s[1];return blanc?[x,y]:[7-x,7-y]},pose=(v,s)=>{const[x,y]=xy(s);v.style.transform=`translate(${x*100}%,${y*100}%)`};
  for(let y=0;y<8;y++)for(let x=0;x<8;x++){const X=blanc?x:7-x,Y=blanc?y:7-y,s='abcdefgh'[X]+(8-Y),q=el('button',(X+Y)%2?'d':'');q.type='button';q.dataset.s=s;if(!x)q.append(el('em','r',8-Y));if(y===7)q.append(el('em','c','abcdefgh'[X]));q.onclick=ev=>{if(!ev.detail)tape(s)};Q[s]=q;bd.append(q)}
  const nom=()=>{for(const s in Q){const p=g.get(s);Q[s].setAttribute('aria-label',s+(p?' '+p.color+' '+p.type:''))}};
  for(const s in Q){const p=g.get(s);if(p){P[s]=dessin(p.type,p.color==='w');pose(P[s],s);bd.append(P[s])}}
  const net=()=>{sel=null;for(const s in Q)Q[s].classList.remove('sel','to','cap','aide')},der2=(a,b)=>{for(const s in Q)Q[s].classList.toggle('last',s===a||s===b)};
  const echec=()=>{for(const s in Q){const p=g.get(s);Q[s].classList.toggle('chk',!!p&&p.type==='k'&&p.color===g.turn()&&g.in_check())}};
  der2(der.slice(0,2),der.slice(2,4));echec();nom();$('mini').firstChild.replaceChildren(...Object.values(P).map(v=>v.cloneNode(true)));
  function joue(u){const a=u.slice(0,2),b=u.slice(2,4),m=g.move({from:a,to:b,promotion:u[4]||'q'});if(!m)return;
    const v=P[a];delete P[a];const pris=m.flags.includes('e')?b[0]+a[1]:b;if(P[pris]){P[pris].remove();delete P[pris]}
    P[b]=v;pose(v,b);if(m.flags.includes('k')||m.flags.includes('q')){const r=a[1],c=m.flags.includes('k')?['h','f']:['a','d'],w=P[c[0]+r];delete P[c[0]+r];P[c[1]+r]=w;pose(w,c[1]+r)}
    if(m.promotion){const z=dessin(m.promotion,m.color==='w');pose(z,b);v.replaceWith(z);P[b]=z}der2(a,b);echec();nom()}
  function choisit(s){net();sel=s;Q[s].classList.add('sel');for(const m of g.moves({square:s,verbose:true}))Q[m.to].classList.add('to',...(m.captured?['cap']:[]))}
  function tape(s){if(occupe||fini||moi!==tour)return;const p=g.get(s);if(p&&p.color===g.turn())return sel===s?net():choisit(s);if(sel)essaie(sel,s)}
  function essaie(a,b){
    if(!g.moves({square:a,verbose:true}).some(m=>m.to===b)){net();pose(P[a],a);return}
    net();const attendu=ligne[i],prom=attendu.slice(0,4)===a+b&&attendu[4]||'q';g.move({from:a,to:b,promotion:prom});const gagneAussi=g.in_checkmate();g.undo();
    if(attendu.slice(0,4)===a+b||gagneAussi){joue(a+b+prom);i++;if(gagneAussi||i>=ligne.length)return fin(true);
      occupe=true;dire(t('continue'));setTimeout(()=>{if(moi!==tour)return;joue(ligne[i++]);occupe=false;dire(t('a_toi'))},500)}
    else{occupe=true;aide=Math.max(aide,1);pose(P[a],b);P[a].style.zIndex=3;dire(t('non'));setTimeout(()=>{if(moi!==tour)return;bd.classList.add('non');P[a].style.zIndex='';pose(P[a],a);occupe=false;setTimeout(()=>bd.classList.remove('non'),320)},380);$('indice').hidden=aide>1}}
  let res='';
  function fin(seul){fini=true;net();const s=Math.max(1,Math.round((performance.now()-debut)/1000)),propre=seul&&aide===0;res=propre&&s<=9999?'-'+s:seul?'':'-x';
    if(seul)bd.classList.add('gagne');for(const k of['indice','solution'])$(k).hidden=true;
    dire(!seul?t('solu'):t(mat?'echecmat':'bien'),!seul?'':typeof ami==='number'&&propre?t('en',s)+' '+t(s<ami?'gagne':s>ami?'perdu':'bien'):propre?t('en',s):' ');
    $('h2').hidden=document.querySelector('#boutons .defier').hidden=false;
    if(typeof ami==='number'&&propre){for(const k of['defi','quoi'])$(k).style.minHeight=$(k).offsetHeight+'px';$('defi').textContent=titre;$('quoi').textContent='';$('quoi').className='score';$('quoi').append(el('span',s<=ami?'top':'',t('toi')+' '+t('sec',s)),el('span',s>=ami?'top':'',t('ami')+' '+t('sec',ami)))}
    if(seul&&!calme)for(let k=0;k<14;k++){const v=dessin('pnbrq'[k%5],k%2),a=k/14*6.283,d=130+k%3*45;v.classList.add('eclat');v.style.cssText=`--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px;--r:${k%2?200:-200}deg`;v.onanimationend=()=>v.remove();$('probleme').append(v)}}
  partage=async dit=>{const u=(R.adresse||location.href.split('#')[0])+'#'+id+res+tt,s=+res.slice(1),m=t(tt?'entre_t':'entre_r')+(L==='fr'?'\u00a0: ':': ')+titre+'. '+(s>0?t('je',s):t('trouves'));
      if(navigator.share)try{await navigator.share({text:m,url:u});return}catch(x){if(x.name==='AbortError')return}
      try{await navigator.clipboard.writeText(m+' '+u);dit(t('copie'))}catch(x){dit(u)}};
  $('indice').onclick=()=>{if(occupe||fini)return;aide=2;net();Q[ligne[i].slice(0,2)].classList.add('aide');dire(t('indice'));$('indice').hidden=true;$('solution').hidden=false};
  $('solution').onclick=()=>{if(occupe||fini)return;occupe=true;aide=3;net();$('solution').hidden=true;const pas=()=>{if(moi!==tour)return;if(i>=ligne.length)return fin(false);joue(ligne[i++]);setTimeout(pas,650)};pas()};
  // toucher ou glisser
  const cible=ev=>{const r=bd.getBoundingClientRect(),x=Math.floor((ev.clientX-r.left)/r.width*8),y=Math.floor((ev.clientY-r.top)/r.height*8);return x<0||y<0||x>7||y>7?null:'abcdefgh'[blanc?x:7-x]+(blanc?8-y:y+1)};
  bd.onpointerdown=ev=>{if(occupe||fini||drag||ev.button)return;const s=cible(ev);if(!s)return;const p=g.get(s);
    if(p&&p.color===g.turn()){const deja=sel===s;choisit(s);drag={s,deja,x:ev.clientX,y:ev.clientY,id:ev.pointerId,va:false};try{bd.setPointerCapture(ev.pointerId)}catch(e){}}else if(sel)tape(s)};
  bd.onpointermove=ev=>{if(!drag||ev.pointerId!==drag.id)return;if(!drag.va&&Math.hypot(ev.clientX-drag.x,ev.clientY-drag.y)<7)return;drag.va=true;const r=bd.getBoundingClientRect(),v=P[drag.s];v.classList.add('leve');v.style.transform=`translate(${ev.clientX-r.left-r.width/16}px,${ev.clientY-r.top-r.width/16}px)`};
  bd.onpointerup=ev=>{if(!drag||ev.pointerId!==drag.id)return;const D=drag;drag=null;P[D.s].classList.remove('leve');if(!D.va){if(D.deja)net();return}const s=cible(ev);if(s&&s!==D.s)essaie(D.s,s);else pose(P[D.s],D.s)};
  bd.onpointercancel=()=>{if(drag){P[drag.s].classList.remove('leve');pose(P[drag.s],drag.s);drag=null}};
  $('indice').hidden=false;dire(t('a_toi'));depart=()=>{if(!debut)debut=performance.now()};if(vu)depart()}
$('indice').textContent=t('bindice');$('solution').textContent=t('bsolution');$('s1').textContent=$('s2').textContent=$('s3').textContent=t('swipe');$('gratuit').textContent=t('gratuit');$('reprend').textContent=t('reprend');
for(const b of document.querySelectorAll('.defier')){b.textContent=t('defier');b.onclick=()=>partage(x=>{b.textContent=x;setTimeout(()=>b.textContent=t('defier'),2500)})}
$('phrase').textContent=t(R.tiktok?'promo2':'promo');$('indep').textContent=t('indep');$('lichess').textContent=t('lichess');
{const PIED={"en":["Privacy","Legal"],"fr":["Confidentialité","Mentions légales"],"es":["Privacidad","Aviso legal"],"pt":["Privacidade","Aviso legal"],"de":["Datenschutz","Impressum"],"it":["Privacy","Note legali"],"tr":["Gizlilik","Yasal bilgiler"],"id":["Privasi","Info hukum"],"hi":["गोपनीयता","कानूनी जानकारी"],"ru":["Конфиденциальность","Правовая информация"],"pl":["Prywatność","Informacje prawne"],"nl":["Privacy","Juridische info"]}[L];$('conf').textContent=PIED[0];$('conf').href='/privacy/#'+L;$('ment').textContent=PIED[1];$('ment').href=L==='fr'?'/legal/#fr':'/legal/'}
const url=R.etat==='testeurs'?(L==='fr'?'/fr':'')+R.testeurs:R.etat==='sortie'?R.play:'';
if(url){$('appli').href=url;$('appli').textContent=t(R.etat);$('appli').hidden=false}else{$('etat').textContent=t('bientot');$('etat').hidden=false}
// le temps part quand le problème arrive à l'écran
let vu=false;new IntersectionObserver(e=>{vu=e[0].isIntersecting;if(vu)depart()},{threshold:.6}).observe($('probleme'));
const va=s=>s&&s.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
for(const p of document.querySelectorAll('.haut')){p.setAttribute('role','button');p.tabIndex=0;p.onclick=()=>va(p.closest('section').nextElementSibling);p.onkeydown=e=>{if(e.key==='Enter')p.onclick()}}
// sans geste au bout de 3 s, le problème pointe son nez
if(!calme)setTimeout(()=>{if($('fil').scrollTop<5)$('un').classList.add('coucou')},3000);
for(const v of document.querySelectorAll('video'))new IntersectionObserver(e=>{e[0].isIntersecting?v.play().catch(()=>{}):v.pause()}).observe(v);
const ouvre=()=>{const l=lien();$('fil').scrollTop=0;l?lance(l.id,l.ami,true,l.tt):lance(SEUL,null,false,'')};
addEventListener('hashchange',ouvre);ouvre();

})();
