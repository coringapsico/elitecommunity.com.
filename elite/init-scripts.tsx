"use client"

import { useEffect } from "react"

export function InitScripts() {
  useEffect(() => {
    const existingScripts = localStorage.getItem("elite_scripts")
    if (!existingScripts) {
      const initialScripts = [
        // Script Free - Todos têm acesso
        {
          id: 1,
          name: "HUD Básico",
          description: "Interface de usuário simples e funcional para seu servidor",
          category: "UI/UX",
          access: "Script Free",
          downloadUrl: "#",
          downloads: 0,
          postedAt: new Date().toISOString(),
        },
        {
          id: 2,
          name: "Sistema de Chat",
          description: "Chat com comandos básicos e filtro de palavras",
          category: "Core",
          access: "Script Free",
          downloadUrl: "#",
          downloads: 0,
          postedAt: new Date().toISOString(),
        },
        {
          id: 3,
          name: "Teleporte Básico",
          description: "Sistema simples de teleporte entre locais predefinidos",
          category: "Gameplay",
          access: "Script Free",
          downloadUrl: "#",
          downloads: 0,
          postedAt: new Date().toISOString(),
        },
        // VIP Premium
        {
          id: 4,
          name: "Sistema de Empregos Premium",
          description: "Vários empregos incluindo motorista, entregador, mecânico e mais",
          category: "Economia",
          access: "VIP Premium",
          downloadUrl: "#",
          downloads: 0,
          postedAt: new Date().toISOString(),
        },
        {
          id: 5,
          name: "Loja de Roupas Avançada",
          description: "Sistema completo de customização de personagem com preview",
          category: "Customização",
          access: "VIP Premium",
          downloadUrl: "#",
          downloads: 0,
          postedAt: new Date().toISOString(),
        },
        {
          id: 6,
          name: "Sistema Bancário",
          description: "Banco com transferências, cartões e empréstimos completos",
          category: "Economia",
          access: "VIP Premium",
          downloadUrl: "#",
          downloads: 0,
          postedAt: new Date().toISOString(),
        },
        // VIP Black
        {
          id: 7,
          name: "Sistema de Garagem Elite",
          description: "Garagem completa com spawn de veículos, customização e garagem compartilhada",
          category: "Veículos",
          access: "VIP Black",
          downloadUrl: "#",
          downloads: 0,
          postedAt: new Date().toISOString(),
        },
        {
          id: 8,
          name: "HUD Elite Premium",
          description: "Interface moderna e totalmente customizável com animações suaves",
          category: "UI/UX",
          access: "VIP Black",
          downloadUrl: "#",
          downloads: 0,
          postedAt: new Date().toISOString(),
        },
        {
          id: 9,
          name: "Sistema de Facções Avançado",
          description: "Gerenciamento completo de facções com território, economia e guerra",
          category: "Gameplay",
          access: "VIP Black",
          downloadUrl: "#",
          downloads: 0,
          postedAt: new Date().toISOString(),
        },
        {
          id: 10,
          name: "Inventário Elite",
          description: "Sistema de inventário drag-and-drop com crafting avançado",
          category: "Core",
          access: "VIP Black",
          downloadUrl: "#",
          downloads: 0,
          postedAt: new Date().toISOString(),
        },
        {
          id: 11,
          name: "Sistema de Casas Premium",
          description: "Compra, venda e customização completa de propriedades com decoração",
          category: "Imóveis",
          access: "VIP Black",
          downloadUrl: "#",
          downloads: 0,
          postedAt: new Date().toISOString(),
        },
      ]
      localStorage.setItem("elite_scripts", JSON.stringify(initialScripts))
    }
  }, [])

  return null
}
