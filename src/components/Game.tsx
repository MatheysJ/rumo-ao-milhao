'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { questions } from '@/data/questions';
import type { ThemeName } from '@/lib/themes';
import { playError, playSuccess, playVictory } from '@/lib/sounds';
import * as S from './Game.styles';
import ThemeToggle from './ThemeToggle';

const NEXT_QUESTION_DELAY = 1800;
const LETTERS = ['A', 'B', 'C', 'D'];

// Formatação manual: o Intl pode variar entre o servidor e o navegador da TV.
const formatMoney = (value: number) =>
  `R$ ${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;

type Props = { theme: ThemeName; onToggleTheme: () => void };

export default function Game({ theme, onToggleTheme }: Props) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const restartRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const finished = index === questions.length;
  const question = finished ? null : questions[index];
  const earned = index > 0 ? questions[index - 1].prize : 0;
  const isCorrect = question !== null && picked === question.answer;
  const isWrong = question !== null && picked !== null && !isCorrect;

  useEffect(() => {
    if (!isCorrect) return;
    const timer = setTimeout(() => {
      setPicked(null);
      setIndex((current) => current + 1);
    }, NEXT_QUESTION_DELAY);
    return () => clearTimeout(timer);
  }, [isCorrect]);

  // O controle remoto precisa sempre de um botão em foco.
  useEffect(() => {
    if (finished || isWrong) restartRef.current?.focus();
    else optionRefs.current[0]?.focus();
  }, [index, finished, isWrong]);

  function choose(option: number) {
    if (!question || picked !== null) return;
    setPicked(option);
    if (option !== question.answer) playError();
    else if (index === questions.length - 1) playVictory();
    else playSuccess();
  }

  function restart() {
    setPicked(null);
    setIndex(0);
  }

  function handleKeyDown(event: KeyboardEvent) {
    // Segurar o OK não pode responder a próxima pergunta nem recomeçar o jogo.
    if (event.key === 'Enter' && event.repeat) {
      event.preventDefault();
      return;
    }
    if (!event.key.startsWith('Arrow')) return;
    event.preventDefault();

    const canRestart = finished || isWrong;
    if (document.activeElement === toggleRef.current) {
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        (canRestart ? restartRef.current : optionRefs.current[3])?.focus();
      }
      return;
    }
    if (canRestart) {
      const goToToggle = event.key === 'ArrowDown' || event.key === 'ArrowRight';
      (goToToggle ? toggleRef : restartRef).current?.focus();
      return;
    }

    const current = optionRefs.current.findIndex((el) => el === document.activeElement);
    if (current === -1) {
      optionRefs.current[0]?.focus();
      return;
    }

    const singleColumn = window.matchMedia('(max-aspect-ratio: 1/1)').matches;
    if (event.key === 'ArrowDown' && current >= (singleColumn ? 3 : 2)) {
      toggleRef.current?.focus();
      return;
    }
    let next = current;
    if (singleColumn) {
      if (event.key === 'ArrowUp') next = Math.max(0, current - 1);
      if (event.key === 'ArrowDown') next = Math.min(3, current + 1);
    } else {
      if (event.key === 'ArrowLeft' && current % 2 === 1) next = current - 1;
      if (event.key === 'ArrowRight' && current % 2 === 0) next = current + 1;
      if (event.key === 'ArrowUp' && current > 1) next = current - 2;
      if (event.key === 'ArrowDown' && current < 2) next = current + 2;
    }
    optionRefs.current[next]?.focus();
  }

  function statusOf(option: number): S.OptionStatus {
    if (!question || picked === null) return 'idle';
    if (option === question.answer) return 'correct';
    return option === picked ? 'wrong' : 'dimmed';
  }

  const themeToggle = <ThemeToggle ref={toggleRef} theme={theme} onToggle={onToggleTheme} />;

  if (!question) {
    return (
      <S.Screen onKeyDown={handleKeyDown}>
        <S.Victory>
          <h1>Você chegou lá!</h1>
          <strong>{formatMoney(earned)}</strong>
          <p>Todas as {questions.length} respostas certas. Feliz Natal!</p>
          <S.PrimaryButton ref={restartRef} type="button" onClick={restart}>
            Jogar de novo
          </S.PrimaryButton>
        </S.Victory>
        {themeToggle}
      </S.Screen>
    );
  }

  return (
    <S.Screen onKeyDown={handleKeyDown}>
      <S.Header>
        <S.Title>Rumo ao Milhão</S.Title>
        <S.Prize>
          Valendo
          <strong>{formatMoney(question.prize)}</strong>
        </S.Prize>
      </S.Header>

      <S.Track aria-hidden="true">
        {questions.map((item, i) => (
          <S.Step key={item.prize} $done={i < index || (i === index && isCorrect)} $current={i === index} />
        ))}
      </S.Track>

      <S.QuestionArea>
        <S.Counter>
          Pergunta {index + 1} de {questions.length}
        </S.Counter>
        <S.QuestionText>{question.text}</S.QuestionText>
      </S.QuestionArea>

      <S.Options>
        {question.options.map((option, i) => {
          const status = statusOf(i);
          const marked = status === 'correct' || status === 'wrong';
          return (
            <S.OptionButton
              key={`${index}-${i}`}
              ref={(el) => {
                optionRefs.current[i] = el;
              }}
              type="button"
              $status={status}
              data-status={status}
              data-marked={marked}
              aria-disabled={picked !== null}
              onClick={() => choose(i)}
            >
              <S.Letter>{status === 'correct' ? '✓' : status === 'wrong' ? '✕' : LETTERS[i]}</S.Letter>
              {option}
            </S.OptionButton>
          );
        })}
      </S.Options>

      <S.Footer>
        <p role="status">
          {isCorrect && `Acertou! Você tem ${formatMoney(question.prize)}.`}
          {isWrong && `Não foi dessa vez. Você chegou a ${formatMoney(earned)}.`}
          {picked === null && `Acumulado: ${formatMoney(earned)}`}
        </p>
        {isWrong && (
          <S.PrimaryButton ref={restartRef} type="button" onClick={restart}>
            Recomeçar
          </S.PrimaryButton>
        )}
      </S.Footer>
      {themeToggle}
    </S.Screen>
  );
}
