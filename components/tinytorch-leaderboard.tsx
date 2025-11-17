"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer } from "@/components/ui/chart"
import { Flame, Trophy, Star, Award, Target, Rocket, LogOut } from "lucide-react"
import { useEffect, useState } from "react"

const eesData = [
  { week: 1, score: 72000 },
  { week: 2, score: 73500 },
  { week: 3, score: 73200 },
  { week: 4, score: 75000 },
  { week: 5, score: 74800 },
  { week: 6, score: 78250 },
]

const moduleData = [
  { week: "Weeks", learning: 0, architectures: 0, optimize: 0, history: 0 },
  { week: "Learning", learning: 20, architectures: 15, optimize: 10, history: 5 },
  { week: "Architectures", learning: 45, architectures: 35, optimize: 25, history: 15 },
  { week: "Optimize", learning: 65, architectures: 55, optimize: 40, history: 30 },
  { week: "Optimize", learning: 75, architectures: 70, optimize: 55, history: 45 },
  { week: "History", learning: 90, architectures: 85, optimize: 75, history: 65 },
]

const leaderboardData = [
  { rank: 1, name: "ML Architect", ees: "78.250", torch: "$Torch", icon: true },
  { rank: 2, name: "Code Samurai", ees: "75.120", torch: "74.980", icon: false },
  { rank: 3, name: "Neural Ninja", ees: "74.950", torch: "72.450", icon: false },
  { rank: 4, name: "Data Sorcerer", ees: "74.900", torch: "68.700", icon: false },
  { rank: 5, name: "Model Builder", ees: "73.800", torch: "65.922", icon: false },
  { rank: 6, name: "Gradient Guru", ees: "72.500", torch: "63.100", icon: false },
  { rank: 7, name: "Tensor Tamer", ees: "71.200", torch: "61.850", icon: false },
  { rank: 8, name: "Backprop Boss", ees: "70.800", torch: "60.200", icon: false },
  { rank: 9, name: "Loss Optimizer", ees: "69.500", torch: "58.900", icon: false },
  { rank: 10, name: "Weight Wizard", ees: "68.300", torch: "57.400", icon: false },
]

const moduleScores = [
  { module: "Neural Networks", topScore: "98.5", submissions: 1247 },
  { module: "Backpropagation", topScore: "97.2", submissions: 1089 },
  { module: "CNN Architectures", topScore: "96.8", submissions: 982 },
  { module: "Optimization", topScore: "95.4", submissions: 876 },
  { module: "Transformers", topScore: "94.1", submissions: 743 },
]

const badgeJourney = [
  { name: "Starter", icon: Star, earned: true, position: 0, color: "#ffd700" },
  { name: "CIFAR-10", icon: Trophy, earned: true, position: 1, color: "#ff6b35" },
  { name: "CNN Master", icon: Award, earned: true, position: 2, color: "#5066a2" },
  { name: "100 Days", icon: Flame, earned: false, position: 3, color: "#ff6b35" },
  { name: "Optimizer", icon: Target, earned: false, position: 4, color: "#a8a8ff" },
  { name: "Elite", icon: Rocket, earned: false, position: 5, color: "#ffd700" },
]

const newsItems = [
  "🔥 ML Architect just submitted the Baby Neural Network!",
  "⚡ Code Samurai unlocked the CNN Pioneer badge!",
  "🏆 Neural Ninja completed CIFAR-10 in record time!",
  "🎯 Data Sorcerer climbed 5 ranks this week!",
  "💫 Model Builder achieved 100-day streak!",
  "🚀 Gradient Guru mastered Backpropagation module!",
  "✨ Tensor Tamer just earned $5,000 in $Torch!",
]

function TypingText({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    setDisplayedText("")
    setCurrentIndex(0)
  }, [text])

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex])
        setCurrentIndex((prev) => prev + 1)
      }, 30) // Very fast typing - 30ms per character
      return () => clearTimeout(timeout)
    }
  }, [currentIndex, text])

  return <span>{displayedText}</span>
}

export function TinyTorchLeaderboard() {
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0)
  const [selectedBuilder, setSelectedBuilder] = useState<string | null>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNewsIndex((prev) => (prev + 1) % newsItems.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-[#f5f3ed] p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-4">
        <Card className="border-2 border-primary bg-card shadow-md">
          <CardContent className="py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border-2 border-primary">
                  <AvatarImage src="/placeholder.svg?height=40&width=40" alt="Evil Rabbit" />
                  <AvatarFallback className="bg-[#ff6b35] text-white font-bold">ER</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-bold text-foreground">Evil Rabbit</div>
                  <div className="text-xs text-muted-foreground">Rank #125 • 78,250 EES</div>
                </div>
              </div>
              <Button variant="outline" size="sm" className="border-2 border-primary bg-transparent">
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-primary bg-card shadow-lg">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-4xl font-bold text-primary flex items-center justify-center gap-3">
              TinyTorch Leaderboard 🔥
            </CardTitle>
            <CardDescription className="text-lg text-foreground mt-2">
              Track your ML engineering journey and compete with the best builders
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="border-2 border-primary bg-gradient-to-r from-[#ff6b35] to-[#ff8555] shadow-lg overflow-hidden relative">
          <CardContent className="p-6">
            <div className="relative h-16 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-white text-xl md:text-2xl font-bold text-center px-4 drop-shadow-lg font-mono">
                  <TypingText text={newsItems[currentNewsIndex]} />
                  <span className="animate-pulse">|</span>
                </p>
              </div>
              {/* Multiple layers of pixel/grain effects */}
              <div className="absolute inset-0 pointer-events-none opacity-20 bg-[repeating-linear-gradient(0deg,transparent,transparent_1px,rgba(0,0,0,0.3)_1px,rgba(0,0,0,0.3)_2px)]" />
              <div className="absolute inset-0 pointer-events-none opacity-15 bg-[repeating-linear-gradient(90deg,transparent,transparent_1px,rgba(0,0,0,0.3)_1px,rgba(0,0,0,0.3)_2px)]" />
              {/* Animated scanline effect */}
              <div className="absolute inset-0 pointer-events-none opacity-10 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.5)_2px,rgba(255,255,255,0.5)_3px)] animate-[scan_8s_linear_infinite]" />
              {/* Noise/grain texture */}
              <div
                className="absolute inset-0 pointer-events-none opacity-30 mix-blend-overlay"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='3.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                  backgroundSize: "200px 200px",
                }}
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-3 auto-rows-auto">
          <Card className="border-2 border-primary bg-card shadow-md md:col-span-2 md:row-span-2">
            <CardHeader>
              <div className="space-y-3">
                <div>
                  <CardTitle className="text-2xl font-bold text-foreground">🏆 Top Builders Leaderboard</CardTitle>
                  <CardDescription className="text-foreground text-base">
                    Ignite your torch and climb ad ranks!
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-y-auto max-h-[700px]">
                <table className="w-full">
                  <thead className="sticky top-0 bg-card z-10">
                    <tr className="border-b-2 border-primary">
                      <th className="pb-3 text-left text-base font-bold text-foreground">Rank</th>
                      <th className="pb-3 text-left text-base font-bold text-foreground">Builder Name</th>
                      <th className="pb-3 text-right text-base font-bold text-foreground">EES Score</th>
                      <th className="pb-3 text-right text-base font-bold text-foreground">$Torch</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboardData.map((builder, index) => (
                      <tr
                        key={index}
                        className="border-b border-primary/30 last:border-0 hover:bg-primary/10 cursor-pointer transition-colors"
                        onClick={() => setSelectedBuilder(builder.name)}
                      >
                        <td className="py-4 text-[#ff6b35] font-bold text-base">#{builder.rank}</td>
                        <td className="py-4 text-[#ff6b35] font-medium text-base hover:underline">{builder.name}</td>
                        <td className="py-4 text-right font-mono text-foreground text-base">{builder.ees}</td>
                        <td className="py-4 text-right">
                          {builder.icon ? (
                            <div className="flex items-center justify-end gap-2">
                              <span className="font-mono text-foreground text-base">{builder.torch}</span>
                              <Flame className="h-7 w-7 fill-[#ff6b35] text-[#ff6b35]" />
                            </div>
                          ) : (
                            <span className="font-mono text-foreground text-base">{builder.torch}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {selectedBuilder && (
                <div className="mt-4 p-4 bg-primary/5 border-2 border-primary rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-foreground">View {selectedBuilder}'s Code</h4>
                    <Button variant="ghost" size="sm" onClick={() => setSelectedBuilder(null)} className="h-6 w-6 p-0">
                      ✕
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Latest submission: Baby Neural Network (CIFAR-10)
                  </p>
                  <Button className="w-full bg-[#ff6b35] hover:bg-[#ff5520] text-white font-bold">
                    View Full Code Submission
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-2 border-primary bg-card shadow-md md:col-span-1 overflow-hidden">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-foreground">Overall Engineering Excellence Score</CardTitle>
              <div className="mt-4">
                <div className="text-5xl font-bold text-primary">78,250 EES</div>
                <div className="mt-2 text-sm font-medium text-[#ff6b35]">+3 Ranks from last week</div>
              </div>
            </CardHeader>
            <CardContent className="overflow-hidden">
              <div className="w-full h-[200px] overflow-hidden">
                <ChartContainer
                  config={{
                    score: {
                      label: "EES Score",
                      color: "#ff6b35",
                    },
                  }}
                  className="h-full w-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={eesData} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                      <defs>
                        <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#ff6b35" stopOpacity={0.2} />
                          <stop offset="100%" stopColor="#ff6b35" stopOpacity={0.05} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="0" stroke="#e5e5e5" vertical={false} />
                      <XAxis dataKey="week" hide />
                      <YAxis hide domain={[70000, 80000]} />
                      <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#ff6b35"
                        strokeWidth={3}
                        dot={{ fill: "#ff6b35", r: 5 }}
                        fill="url(#scoreGradient)"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary bg-card shadow-md md:col-span-1 overflow-hidden">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-primary">Module Mastery Progress</CardTitle>
              <CardDescription className="text-foreground">
                Building deep understanding, one systems one at time.
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-hidden">
              <div className="w-full h-[200px] overflow-hidden">
                <ChartContainer
                  config={{
                    learning: { label: "Learning", color: "#ff6b35" },
                    architectures: { label: "Architectures", color: "#a8a8ff" },
                    optimize: { label: "Optimize", color: "#c8c8ff" },
                    history: { label: "History", color: "#d8d8ff" },
                  }}
                  className="h-full w-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={moduleData} margin={{ top: 5, right: 5, bottom: 20, left: 5 }}>
                      <CartesianGrid strokeDasharray="0" stroke="#e5e5e5" vertical={false} />
                      <XAxis
                        dataKey="week"
                        tick={{ fill: "#5066a2", fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis hide />
                      <Line
                        type="monotone"
                        dataKey="learning"
                        stroke="#ff6b35"
                        strokeWidth={3}
                        dot={{ fill: "#ff6b35", r: 4 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="architectures"
                        stroke="#a8a8ff"
                        strokeWidth={2}
                        dot={{ fill: "#a8a8ff", r: 3 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="optimize"
                        stroke="#c8c8ff"
                        strokeWidth={2}
                        dot={{ fill: "#c8c8ff", r: 3 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="history"
                        stroke="#d8d8ff"
                        strokeWidth={2}
                        dot={{ fill: "#d8d8ff", r: 3 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary bg-card shadow-md md:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-foreground">📚 Top Scoring Modules</CardTitle>
              <CardDescription className="text-foreground">
                Highest performing modules across all builders
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {moduleScores.map((module, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg border-2 border-primary/30 bg-background hover:bg-primary/5 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-2xl font-bold text-[#ff6b35]">#{index + 1}</div>
                      <div>
                        <div className="font-bold text-foreground">{module.module}</div>
                        <div className="text-xs text-muted-foreground">{module.submissions} submissions</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-mono font-bold text-primary">{module.topScore}</div>
                      <div className="text-xs text-muted-foreground">top score</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary bg-card shadow-md md:col-span-1">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-foreground">🗺️ Badge Journey</CardTitle>
              <CardDescription className="text-foreground">Your path to mastery</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative h-[400px] flex flex-col justify-between py-4">
                <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
                  <path
                    d="M 60 30 Q 120 50, 60 90 Q 20 130, 60 170 Q 120 210, 60 250 Q 20 290, 60 330 Q 100 360, 60 380"
                    stroke="#e5e5e5"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray="8,4"
                  />
                </svg>
                {badgeJourney.map((badge, index) => {
                  const Icon = badge.icon
                  const yPositions = [30, 90, 170, 250, 330, 380]
                  const xPositions = [60, 60, 60, 60, 60, 60]
                  return (
                    <div
                      key={index}
                      className="relative flex items-center gap-3"
                      style={{ zIndex: 1, marginLeft: index % 2 === 0 ? "0" : "auto" }}
                    >
                      <div
                        className={`flex items-center justify-center h-12 w-12 rounded-full border-3 shadow-lg ${
                          badge.earned ? "bg-white border-[#ff6b35]" : "bg-gray-100 border-gray-300 opacity-50"
                        }`}
                      >
                        <Icon className="h-6 w-6" style={{ color: badge.earned ? badge.color : "#999" }} />
                      </div>
                      <div className={badge.earned ? "" : "opacity-50"}>
                        <div className="font-bold text-sm text-foreground">{badge.name}</div>
                        <div className="text-xs text-muted-foreground">{badge.earned ? "Earned ✓" : "Locked"}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
              <div className="mt-4 p-3 bg-primary/5 rounded-lg border-2 border-primary/30">
                <div className="text-sm font-medium text-foreground mb-1">Next Badge: 100 Days</div>
                <div className="text-xs text-muted-foreground mb-2">23 days remaining</div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-[#ff6b35] h-2 rounded-full" style={{ width: "77%" }} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary bg-card shadow-md md:col-span-3">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-foreground">Your Builder Profile</CardTitle>
              <CardDescription className="text-foreground">
                Track your journey through ML systems engineering.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="builder-name" className="text-foreground font-medium">
                    Builder Name
                  </Label>
                  <Input
                    id="builder-name"
                    defaultValue="Evil Rabbit"
                    className="border-2 border-primary bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground font-medium">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue="example@acme.com"
                    className="border-2 border-primary bg-background"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-medium text-foreground">Latest Milestone Unlocked</div>
                <div className="flex items-baseline gap-2">
                  <span className="text-foreground font-bold">1998:</span>
                  <span className="text-[#ff6b35] font-medium">CIFAR-10 CNN</span>
                  <span className="ml-auto text-primary text-sm">#125 globally</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-sm font-medium text-foreground">Badges Earned</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {badgeJourney.map((badge, index) => {
                    const Icon = badge.icon
                    return (
                      <div
                        key={index}
                        className="flex flex-col items-center gap-2 rounded-lg border-2 border-primary bg-background p-3 shadow-sm"
                      >
                        <Icon className="h-6 w-6" style={{ color: badge.color }} />
                        <span className="text-xs text-center font-medium text-foreground leading-tight">
                          {badge.name}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <Button className="w-full bg-[#ff6b35] hover:bg-[#ff5520] text-white font-bold border-2 border-primary shadow-md">
                View Full Progress Report
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
