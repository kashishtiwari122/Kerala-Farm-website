"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Trophy,
  Leaf,
  Users,
  Target,
  Globe,
  Sprout,
  Droplets,
  Sun,
  Award,
  MapPin,
  Brain,
  Zap,
  Clock,
  Star,
  Play,
} from "lucide-react"

export default function KeralaFarmGamePlatform() {
  const [language, setLanguage] = useState<"en" | "ml">("en")
  const [selectedFarm, setSelectedFarm] = useState<string | null>(null)
  const [cropMatchGame, setCropMatchGame] = useState({ score: 0, timeLeft: 30, isPlaying: false, currentPair: null })
  const [weatherQuiz, setWeatherQuiz] = useState({ currentQuestion: 0, score: 0, isPlaying: false })
  const [plantingSimulator, setPlantingSimulator] = useState({ plantsGrown: 0, waterLevel: 100, isPlaying: false })

  const translations = {
    en: {
      title: "🌾 Kerala Farm Quest",
      subtitle: "Master Sustainable Farming Through Fun & Learning",
      selectFarm: "Choose Your Agricultural Journey",
      dashboard: "Farm Hub",
      quests: "Missions",
      community: "Farmers Circle",
      profile: "My Farm",
      games: "Farm Games",
      currentLevel: "Farm Level",
      sustainabilityScore: "Eco Score",
      activeQuests: "Active Missions",
      completedQuests: "Monthly Wins",
      leaderboard: "Kerala Champions",
      recentAchievements: "Fresh Achievements",
      startQuest: "Begin Mission",
      viewAll: "Explore All",
      points: "coins",
      level: "Level",
      farmer: "Farmer",
      playNow: "Play Now",
      cropMatch: "Crop Memory Match",
      weatherWisdom: "Weather Wisdom Quiz",
      plantingPro: "Smart Planting Simulator",
      dailyChallenge: "Today's Challenge",
      streakBonus: "Streak Bonus",
      farmCoins: "Farm Coins",
    },
    ml: {
      title: "🌾 കേരള ഫാം ക്വസ്റ്റ്",
      subtitle: "രസകരവും പഠനപരവുമായ സുസ്ഥിര കൃഷി",
      selectFarm: "നിങ്ങളുടെ കാർഷിക യാത്ര തിരഞ്ഞെടുക്കുക",
      dashboard: "ഫാം ഹബ്",
      quests: "ദൗത്യങ്ങൾ",
      community: "കർഷക സർക്കിൾ",
      profile: "എന്റെ ഫാം",
      games: "ഫാം ഗെയിമുകൾ",
      currentLevel: "ഫാം ലെവൽ",
      sustainabilityScore: "ഇക്കോ സ്കോർ",
      activeQuests: "സജീവ ദൗത്യങ്ങൾ",
      completedQuests: "മാസിക വിജയങ്ങൾ",
      leaderboard: "കേരള ചാമ്പ്യൻമാർ",
      recentAchievements: "പുതിയ നേട്ടങ്ങൾ",
      startQuest: "ദൗത്യം ആരംഭിക്കുക",
      viewAll: "എല്ലാം കാണുക",
      points: "നാണയങ്ങൾ",
      level: "ലെവൽ",
      farmer: "കർഷകൻ",
      playNow: "ഇപ്പോൾ കളിക്കുക",
      cropMatch: "വിള മെമ്മറി മാച്ച്",
      weatherWisdom: "കാലാവസ്ഥാ ജ്ഞാന ക്വിസ്",
      plantingPro: "സ്മാർട്ട് നടീൽ സിമുലേറ്റർ",
      dailyChallenge: "ഇന്നത്തെ വെല്ലുവിളി",
      streakBonus: "സ്ട്രീക്ക് ബോണസ്",
      farmCoins: "ഫാം നാണയങ്ങൾ",
    },
  }

  const t = translations[language]

  const farmTypes = [
    {
      id: "rice",
      name: language === "en" ? "🌾 Rice Farming" : "🌾 നെൽകൃഷി",
      icon: "🌾",
      color: "bg-primary",
      description: language === "en" ? "Master the art of paddy cultivation" : "നെൽകൃഷിയുടെ കല പഠിക്കുക",
    },
    {
      id: "coconut",
      name: language === "en" ? "🥥 Coconut Plantation" : "🥥 തെങ്ങിൻ തോട്ടം",
      icon: "🥥",
      color: "bg-secondary",
      description: language === "en" ? "Grow Kerala's golden treasure" : "കേരളത്തിന്റെ സ്വർണ്ണ നിധി വളർത്തുക",
    },
    {
      id: "spices",
      name: language === "en" ? "🌶️ Spice Cultivation" : "🌶️ മസാല കൃഷി",
      icon: "🌶️",
      color: "bg-accent",
      description: language === "en" ? "Cultivate aromatic spice gardens" : "സുഗന്ധമുള്ള മസാല തോട്ടങ്ങൾ കൃഷി ചെയ്യുക",
    },
    {
      id: "banana",
      name: language === "en" ? "🍌 Banana Farming" : "🍌 വാഴകൃഷി",
      icon: "🍌",
      color: "bg-chart-3",
      description: language === "en" ? "Harvest nature's perfect snack" : "പ്രകൃതിയുടെ മികച്ച ലഘുഭക്ഷണം വിളവെടുക്കുക",
    },
    {
      id: "vegetables",
      name: language === "en" ? "🥬 Vegetable Garden" : "🥬 പച്ചക്കറി തോട്ടം",
      icon: "🥬",
      color: "bg-chart-4",
      description: language === "en" ? "Fresh veggies for healthy living" : "ആരോഗ്യകരമായ ജീവിതത്തിനായി പുതിയ പച്ചക്കറികൾ",
    },
    {
      id: "rubber",
      name: language === "en" ? "🌳 Rubber Plantation" : "🌳 റബ്ബർ തോട്ടം",
      icon: "🌳",
      color: "bg-chart-5",
      description: language === "en" ? "Sustainable rubber production" : "സുസ്ഥിര റബ്ബർ ഉത്പാദനം",
    },
  ]

  const activeQuests = [
    {
      id: 1,
      title: language === "en" ? "🌿 Organic Pest Warrior" : "🌿 ജൈവ കീട യോദ്ധാവ്",
      description:
        language === "en"
          ? "Master neem-based pest control & earn Eco-Warrior badge!"
          : "വേപ്പ് അടിസ്ഥാനമാക്കിയ കീടനിയന്ത്രണം പഠിച്ച് ഇക്കോ-വാരിയർ ബാഡ്ജ് നേടുക!",
      progress: 65,
      reward: 250,
      icon: <Leaf className="h-5 w-5" />,
      difficulty: "Medium",
      timeLeft: "5 days",
    },
    {
      id: 2,
      title: language === "en" ? "💧 Water Conservation Hero" : "💧 ജല സംരക്ഷണ നായകൻ",
      description:
        language === "en" ? "Install drip irrigation & save 40% water usage!" : "ഡ്രിപ്പ് ജലസേചനം സ്ഥാപിച്ച് 40% ജലം ലാഭിക്കുക!",
      progress: 30,
      reward: 350,
      icon: <Droplets className="h-5 w-5" />,
      difficulty: "Hard",
      timeLeft: "3 days",
    },
    {
      id: 3,
      title: language === "en" ? "🌱 Soil Health Detective" : "🌱 മണ്ണിന്റെ ആരോഗ്യ ഡിറ്റക്ടീവ്",
      description:
        language === "en"
          ? "Complete soil analysis & unlock premium fertilizer tips!"
          : "മണ്ണ് വിശകലനം പൂർത്തിയാക്കി പ്രീമിയം വളം ടിപ്പുകൾ അൺലോക്ക് ചെയ്യുക!",
      progress: 80,
      reward: 180,
      icon: <Sun className="h-5 w-5" />,
      difficulty: "Easy",
      timeLeft: "1 day",
    },
  ]

  const miniGames = [
    {
      id: "crop-match",
      title: t.cropMatch,
      description:
        language === "en"
          ? "Match crops with their ideal growing seasons"
          : "വിളകളെ അവയുടെ അനുയോജ്യമായ വളർച്ചാ സീസണുമായി പൊരുത്തപ്പെടുത്തുക",
      icon: <Brain className="h-6 w-6" />,
      difficulty: "Easy",
      reward: 50,
      color: "bg-blue-500",
    },
    {
      id: "weather-quiz",
      title: t.weatherWisdom,
      description:
        language === "en"
          ? "Test your knowledge about Kerala's monsoon patterns"
          : "കേരളത്തിന്റെ മൺസൂൺ പാറ്റേണുകളെക്കുറിച്ചുള്ള നിങ്ങളുടെ അറിവ് പരിശോധിക്കുക",
      icon: <Zap className="h-6 w-6" />,
      difficulty: "Medium",
      reward: 75,
      color: "bg-purple-500",
    },
    {
      id: "planting-sim",
      title: t.plantingPro,
      description:
        language === "en"
          ? "Simulate optimal planting strategies for maximum yield"
          : "പരമാവധി വിളവിനായി ഒപ്റ്റിമൽ നടീൽ തന്ത്രങ്ങൾ അനുകരിക്കുക",
      icon: <Sprout className="h-6 w-6" />,
      difficulty: "Hard",
      reward: 100,
      color: "bg-green-500",
    },
  ]

  const leaderboardData = [
    {
      name: language === "en" ? "🏆 Ravi Kumar" : "🏆 രവി കുമാർ",
      points: 2450,
      level: 12,
      avatar: "/indian-farmer-1.jpg",
      badge: "Eco Master",
      streak: 15,
    },
    {
      name: language === "en" ? "🥈 Priya Nair" : "🥈 പ്രിയ നായർ",
      points: 2380,
      level: 11,
      avatar: "/indian-female-farmer.jpg",
      badge: "Water Saver",
      streak: 12,
    },
    {
      name: language === "en" ? "🥉 Suresh Menon" : "🥉 സുരേഷ് മേനോൻ",
      points: 2290,
      level: 11,
      avatar: "/indian-farmer-2.jpg",
      badge: "Crop Expert",
      streak: 8,
    },
    {
      name: language === "en" ? "⭐ Lakshmi Devi" : "⭐ ലക്ഷ്മി ദേവി",
      points: 2150,
      level: 10,
      avatar: "/indian-female-farmer-2.jpg",
      badge: "Organic Pro",
      streak: 20,
    },
  ]

  if (!selectedFarm) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50">
        {/* Language Toggle */}
        <div className="flex justify-end p-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setLanguage(language === "en" ? "ml" : "en")}
            className="gap-2 hover:scale-105 transition-transform"
          >
            <Globe className="h-4 w-4" />
            {language === "en" ? "മലയാളം" : "English"}
          </Button>
        </div>

        {/* Farm Selection */}
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-foreground mb-4 text-balance">{t.title}</h1>
            <p className="text-2xl text-muted-foreground mb-8 text-pretty">{t.subtitle}</p>
            <div className="flex items-center justify-center gap-2 mb-8">
              <MapPin className="h-5 w-5 text-primary" />
              <span className="text-lg font-medium">Kerala, India 🇮🇳</span>
            </div>
            <div className="flex justify-center gap-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">10K+</div>
                <div className="text-sm text-muted-foreground">Active Farmers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">50+</div>
                <div className="text-sm text-muted-foreground">Learning Quests</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">25+</div>
                <div className="text-sm text-muted-foreground">Fun Games</div>
              </div>
            </div>
          </div>

          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-semibold text-center mb-8">{t.selectFarm}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {farmTypes.map((farm) => (
                <Card
                  key={farm.id}
                  className="cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 hover:border-primary"
                  onClick={() => setSelectedFarm(farm.id)}
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center text-4xl mx-auto mb-4 border-4 border-primary/20">
                      {farm.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{farm.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{farm.description}</p>
                    <Button className="w-full text-lg py-6 hover:scale-105 transition-transform">
                      {language === "en" ? "🚀 Start Journey" : "🚀 യാത്ര ആരംഭിക്കുക"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg">
                <Sprout className="h-7 w-7 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">{t.title}</h1>
                <p className="text-sm text-muted-foreground">{farmTypes.find((f) => f.id === selectedFarm)?.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-yellow-100 px-3 py-1 rounded-full">
                <span className="text-yellow-600 font-bold">🪙 1,250</span>
                <span className="text-xs text-yellow-700">{t.farmCoins}</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLanguage(language === "en" ? "ml" : "en")}
                className="hover:scale-105 transition-transform"
              >
                <Globe className="h-4 w-4 mr-2" />
                {language === "en" ? "മലയാളം" : "English"}
              </Button>
              <Avatar className="ring-2 ring-primary/20">
                <AvatarImage src="/kerala-farmer.jpg" />
                <AvatarFallback>KF</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-card/50 backdrop-blur-sm">
            <TabsTrigger
              value="dashboard"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {t.dashboard}
            </TabsTrigger>
            <TabsTrigger
              value="quests"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {t.quests}
            </TabsTrigger>
            <TabsTrigger
              value="games"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {t.games}
            </TabsTrigger>
            <TabsTrigger
              value="community"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {t.community}
            </TabsTrigger>
            <TabsTrigger
              value="profile"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {t.profile}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center shadow-lg">
                      <Trophy className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{t.currentLevel}</p>
                      <p className="text-3xl font-bold text-primary">8</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Progress value={75} className="w-16 h-2" />
                        <span className="text-xs text-muted-foreground">75%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary/80 rounded-full flex items-center justify-center shadow-lg">
                      <Leaf className="h-6 w-6 text-secondary-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{t.sustainabilityScore}</p>
                      <p className="text-3xl font-bold text-secondary">85%</p>
                      <Badge variant="secondary" className="mt-1 text-xs">
                        +5% this week
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent/80 rounded-full flex items-center justify-center shadow-lg">
                      <Target className="h-6 w-6 text-accent-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{t.activeQuests}</p>
                      <p className="text-3xl font-bold text-accent">3</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">2 due today</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-chart-3/10 to-chart-3/5 border-chart-3/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-chart-3 to-chart-3/80 rounded-full flex items-center justify-center shadow-lg">
                      <Award className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{t.completedQuests}</p>
                      <p className="text-3xl font-bold text-chart-3">12</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="h-3 w-3 text-yellow-500 fill-current" />
                        <span className="text-xs text-muted-foreground">7-day streak!</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-700">
                  <Zap className="h-5 w-5" />
                  {t.dailyChallenge}
                  <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                    24h left
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-lg">🌧️ Monsoon Preparation Master</h4>
                    <p className="text-muted-foreground">Complete 3 water management tasks before the rains arrive!</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Progress value={66} className="w-32" />
                      <span className="text-sm font-medium">2/3 completed</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-yellow-500 text-white mb-2">+500 {t.farmCoins}</Badge>
                    <br />
                    <Badge variant="outline" className="border-orange-300 text-orange-700">
                      Double XP
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Active Quests */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    {t.activeQuests}
                  </span>
                  <Button variant="outline" size="sm" className="hover:scale-105 transition-transform bg-transparent">
                    {t.viewAll}
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeQuests.map((quest) => (
                  <div
                    key={quest.id}
                    className="flex items-center gap-4 p-4 border rounded-lg bg-gradient-to-r from-card to-muted/20 hover:shadow-md transition-shadow"
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center">
                      {quest.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold">{quest.title}</h4>
                        <Badge
                          variant={
                            quest.difficulty === "Easy"
                              ? "secondary"
                              : quest.difficulty === "Medium"
                                ? "default"
                                : "destructive"
                          }
                          className="text-xs"
                        >
                          {quest.difficulty}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{quest.description}</p>
                      <div className="flex items-center gap-2">
                        <Progress value={quest.progress} className="flex-1" />
                        <span className="text-sm font-medium">{quest.progress}%</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">⏰ {quest.timeLeft} remaining</p>
                    </div>
                    <div className="text-right">
                      <Badge className="mb-2 bg-yellow-500 text-white">
                        +{quest.reward} {t.farmCoins}
                      </Badge>
                      <br />
                      <Button size="sm" className="hover:scale-105 transition-transform">
                        {t.startQuest}
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Leaderboard */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  {t.leaderboard}
                  <Badge variant="outline" className="ml-2">
                    This Week
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {leaderboardData.map((user, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 p-3 rounded-lg bg-gradient-to-r from-muted/30 to-muted/10 hover:from-muted/50 hover:to-muted/20 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shadow-lg ${
                            index === 0
                              ? "bg-gradient-to-br from-yellow-400 to-yellow-600 text-white"
                              : index === 1
                                ? "bg-gradient-to-br from-gray-300 to-gray-500 text-white"
                                : index === 2
                                  ? "bg-gradient-to-br from-amber-500 to-amber-700 text-white"
                                  : "bg-gradient-to-br from-muted to-muted-foreground/20 text-muted-foreground"
                          }`}
                        >
                          {index + 1}
                        </div>
                        <Avatar className="w-12 h-12 ring-2 ring-primary/20">
                          <AvatarImage src={user.avatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">{user.name}</p>
                        <div className="flex items-center gap-2">
                          <p className="text-sm text-muted-foreground">
                            {t.level} {user.level} {t.farmer}
                          </p>
                          <Badge variant="outline" className="text-xs">
                            {user.badge}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary text-lg">{user.points.toLocaleString()}</p>
                        <div className="flex items-center gap-1 justify-end">
                          <span className="text-xs text-muted-foreground">{user.streak} day streak</span>
                          <span className="text-orange-500">🔥</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="quests">
            <Card>
              <CardHeader>
                <CardTitle>Available Quests</CardTitle>
                <CardDescription>Complete quests to earn points and improve your sustainability score</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground py-8">Quest system coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="games" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">🎮 Farm Learning Games</h2>
              <p className="text-muted-foreground">
                Learn while you play! Master farming concepts through fun interactive games.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {miniGames.map((game) => (
                <Card key={game.id} className="hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <CardHeader>
                    <div
                      className={`w-16 h-16 bg-white border-4 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}
                      style={{
                        borderColor:
                          game.color.replace("bg-", "").replace("500", "") === "blue"
                            ? "#3b82f6"
                            : game.color.replace("bg-", "").replace("500", "") === "purple"
                              ? "#8b5cf6"
                              : "#10b981",
                      }}
                    >
                      <div className={`${game.color.replace("bg-", "text-")} text-2xl`}>{game.icon}</div>
                    </div>
                    <CardTitle className="text-center">{game.title}</CardTitle>
                    <CardDescription className="text-center">{game.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center space-y-4">
                    <div className="flex justify-center gap-4">
                      <Badge
                        variant={
                          game.difficulty === "Easy"
                            ? "secondary"
                            : game.difficulty === "Medium"
                              ? "default"
                              : "destructive"
                        }
                      >
                        {game.difficulty}
                      </Badge>
                      <Badge className="bg-yellow-500 text-white">+{game.reward} coins</Badge>
                    </div>
                    <Button className="w-full hover:scale-105 transition-transform">
                      <Play className="h-4 w-4 mr-2" />
                      {t.playNow}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-700">
                  <Trophy className="h-5 w-5" />
                  Game Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                    <div className="text-3xl mb-2">🏆</div>
                    <div className="font-semibold">Memory Master</div>
                    <div className="text-sm text-muted-foreground">Perfect score in Crop Match</div>
                    <Badge className="mt-2 bg-green-500">Unlocked</Badge>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                    <div className="text-3xl mb-2">🌟</div>
                    <div className="font-semibold">Weather Wizard</div>
                    <div className="text-sm text-muted-foreground">100% in Weather Quiz</div>
                    <Badge variant="outline" className="mt-2">
                      Locked
                    </Badge>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                    <div className="text-3xl mb-2">🌱</div>
                    <div className="font-semibold">Planting Pro</div>
                    <div className="text-sm text-muted-foreground">Optimal yield simulation</div>
                    <Badge variant="outline" className="mt-2">
                      Locked
                    </Badge>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                    <div className="text-3xl mb-2">🎯</div>
                    <div className="font-semibold">Game Champion</div>
                    <div className="text-sm text-muted-foreground">Master all mini-games</div>
                    <Badge variant="outline" className="mt-2">
                      Locked
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="community">
            <Card>
              <CardHeader>
                <CardTitle>Community Forum</CardTitle>
                <CardDescription>Connect with fellow farmers and share experiences</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground py-8">Community features coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Farmer Profile</CardTitle>
                <CardDescription>Manage your profile and view achievements</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground py-8">Profile management coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
