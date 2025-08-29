import React from "react";
import { Torus } from "@react-three/drei";

const squareSize = 1;
const boardSize = 8;

const colors = {
  whiteSquare: "#ffffff",
  blackSquare: "#444444",
  whitePiece: "#f0f0f0",
  blackPiece: "#222222",
};

const Square = ({ x, z, color }) => (
  <mesh position={[x, 0, z]} receiveShadow>
    <boxGeometry args={[squareSize, 0.1, squareSize]} />
    <meshStandardMaterial color={color} />
  </mesh>
);

const Piece = ({ x, z, color }) => (
  <mesh position={[x, 0.25, z]} castShadow>
    {/* Torus simula una pieza */}
    <torusGeometry args={[0.3, 0.15, 16, 100]} />
    <meshStandardMaterial color={color} />
  </mesh>
);

const Lab2 = () => {
  const board = [];

  for (let row = 0; row < boardSize; row++) {
    for (let col = 0; col < boardSize; col++) {
      const x = col * squareSize - (boardSize / 2 - 0.5);
      const z = row * squareSize - (boardSize / 2 - 0.5);
      const isBlack = (row + col) % 2 === 1;
      board.push(
        <Square
          key={`square-${row}-${col}`}
          x={x}
          z={z}
          color={isBlack ? colors.blackSquare : colors.whiteSquare}
        />
      );

      // Piezas en las filas de ajedrez iniciales
      const pieceColor =
        row === 0 || row === 1
          ? colors.blackPiece
          : row === 6 || row === 7
          ? colors.whitePiece
          : null;

      if (pieceColor) {
        board.push(
          <Piece key={`piece-${row}-${col}`} x={x} z={z} color={pieceColor} />
        );
      }
    }
  }

  return <>{board}</>;
};

export default Lab2;
