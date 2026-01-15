import { useState, useCallback } from 'react';
import { fetchQuestions as fetchQuestionsApi, submitResult as submitResultApi } from '../services/api';

const PASS_THRESHOLD = Number(import.meta.env.VITE_PASS_THRESHOLD) || 3;
const QUESTION_COUNT = Number(import.meta.env.VITE_QUESTION_COUNT) || 5;

export const useGameLogic = () => {
    const [gameState, setGameState] = useState('lobby'); // lobby, playing, result, error
    const [playerId, setPlayerId] = useState('');
    const [questions, setQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [userAnswers, setUserAnswers] = useState([]); // Store answers for review if needed

    const startGame = useCallback(async (id) => {
        if (!id.trim()) return;
        setLoading(true);
        setPlayerId(id);
        try {
            const q = await fetchQuestionsApi(QUESTION_COUNT);
            if (q && q.length > 0) {
                setQuestions(q);
                setCurrentQuestionIndex(0);
                setScore(0);
                setUserAnswers([]);
                setGameState('playing');
                setError(null);
            } else {
                setError('No questions found.');
            }
        } catch (err) {
            console.error(err);
            setError(`Failed to load questions. (${err.message})`);
        } finally {
            setLoading(false);
        }
    }, []);

    const handleAnswer = useCallback((answer) => {
        const currentQ = questions[currentQuestionIndex];
        const isCorrect = answer === currentQ.answer;

        if (isCorrect) {
            setScore(prev => prev + 1);
        }

        // Determine next state
        if (currentQuestionIndex + 1 < questions.length) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else {
            finishGame(score + (isCorrect ? 1 : 0)); // Pass trackable score immediately
        }
    }, [currentQuestionIndex, questions, score]);

    const finishGame = async (finalScore) => {
        setLoading(true);
        const passed = finalScore >= PASS_THRESHOLD;
        try {
            await submitResultApi({
                id: playerId,
                score: finalScore,
                total: questions.length,
                passed
            });
            setScore(finalScore); // Ensure state is synced
            setGameState('result');
        } catch (err) {
            console.error('Submission failed', err);
            // Still show result even if submission fails?
            setScore(finalScore);
            setGameState('result');
            // Maybe set an error flag?
        } finally {
            setLoading(false);
        }
    };

    const restartGame = () => {
        setGameState('lobby');
        setPlayerId('');
        setQuestions([]);
        setScore(0);
    };

    return {
        gameState,
        playerId,
        questions,
        currentQuestionIndex,
        currentQuestion: questions[currentQuestionIndex],
        score,
        loading,
        error,
        startGame,
        handleAnswer,
        restartGame,
        passThreshold: PASS_THRESHOLD,
        totalQuestions: questions.length
    };
};
