import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Answer, BasicInfo } from '../types'
import { demoAnswers, demoBasicInfo } from '../data/demoData'

interface AppState {
  basicInfo: BasicInfo | null
  answers: Answer[]
  chatStarted: boolean
  profileGenerated: boolean
  setBasicInfo: (info: BasicInfo) => void
  addAnswer: (a: Answer) => void
  updateLastAnswer: (a: Answer) => void
  removeAnswerAt: (index: number) => void
  clearAnswers: () => void
  setChatStarted: (v: boolean) => void
  setProfileGenerated: (v: boolean) => void
  resetAll: () => void
  loadDemo: () => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      basicInfo: null,
      answers: [],
      chatStarted: false,
      profileGenerated: false,
      setBasicInfo: (info) => set({ basicInfo: info }),
      addAnswer: (a) => set((s) => ({ answers: [...s.answers, a] })),
      updateLastAnswer: (a) =>
        set((s) => {
          const arr = [...s.answers]
          arr[arr.length - 1] = a
          return { answers: arr }
        }),
      removeAnswerAt: (index) =>
        set((s) => {
          const arr = [...s.answers]
          arr.splice(index, 1)
          return { answers: arr }
        }),
      clearAnswers: () => set({ answers: [], profileGenerated: false }),
      setChatStarted: (v) => set({ chatStarted: v }),
      setProfileGenerated: (v) => set({ profileGenerated: v }),
      resetAll: () => set({ basicInfo: null, answers: [], chatStarted: false, profileGenerated: false }),
      loadDemo: () =>
        set({
          basicInfo: demoBasicInfo,
          answers: demoAnswers,
          chatStarted: true,
          profileGenerated: true
        })
    }),
    { name: 'career-explorer-v1' }
  )
)
