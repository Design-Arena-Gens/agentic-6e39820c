import { useState, useEffect } from 'react'
import { Home, User, Bell, Settings, Moon, Sun, TrendingUp, MessageSquare, Bookmark, Share2, ChevronUp, ChevronDown } from 'lucide-react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import './App.css'

interface Article {
  id: number
  title: string
  summary: string
  source: string
  sourceImage: string
  category: string
  timestamp: string
  upvotes: number
  downvotes: number
  comments: Comment[]
  imageUrl?: string
  isBreaking?: boolean
}

interface Comment {
  id: number
  author: string
  authorImage: string
  content: string
  timestamp: string
  replies: Comment[]
  upvotes: number
}

interface UserProfile {
  name: string
  username: string
  avatar: string
  bio: string
  followedTopics: string[]
  followedSources: string[]
}

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [activeTab, setActiveTab] = useState('home')
  const [savedArticles, setSavedArticles] = useState<number[]>([])
  const [userVotes, setUserVotes] = useState<{[key: number]: 'up' | 'down' | null}>({})
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null)
  const [newComment, setNewComment] = useState('')
  const [notifications] = useState<string[]>(['Breaking: Major tech announcement', 'New article in Technology'])
  const [searchQuery, setSearchQuery] = useState('')
  
  const [userProfile] = useState<UserProfile>({
    name: 'Alex Johnson',
    username: '@alexj',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    bio: 'Tech enthusiast and news junkie. Always staying informed.',
    followedTopics: ['Technology', 'Science', 'Politics', 'Business'],
    followedSources: ['TechCrunch', 'The Verge', 'Reuters', 'BBC News']
  })

  const [articles, setArticles] = useState<Article[]>([
    {
      id: 1,
      title: 'Revolutionary AI Breakthrough Announced by Leading Tech Company',
      summary: 'Scientists have developed a new artificial intelligence system that can understand and generate human-like responses with unprecedented accuracy. This breakthrough could transform how we interact with technology.',
      source: 'TechCrunch',
      sourceImage: 'https://api.dicebear.com/7.x/initials/svg?seed=TC',
      category: 'Technology',
      timestamp: '2 hours ago',
      upvotes: 1247,
      downvotes: 23,
      imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop',
      isBreaking: true,
      comments: [
        {
          id: 1,
          author: 'Sarah Chen',
          authorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
          content: 'This is absolutely groundbreaking! The implications for healthcare and education are enormous.',
          timestamp: '1 hour ago',
          upvotes: 45,
          replies: [
            {
              id: 2,
              author: 'Mike Ross',
              authorImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
              content: 'Agreed! Though we need to be careful about ethical considerations.',
              timestamp: '45 minutes ago',
              upvotes: 12,
              replies: []
            }
          ]
        }
      ]
    },
    {
      id: 2,
      title: 'Global Climate Summit Reaches Historic Agreement',
      summary: 'World leaders have signed a comprehensive climate accord aimed at reducing carbon emissions by 50% over the next decade. The agreement includes binding commitments from major economies.',
      source: 'Reuters',
      sourceImage: 'https://api.dicebear.com/7.x/initials/svg?seed=RE',
      category: 'Politics',
      timestamp: '4 hours ago',
      upvotes: 892,
      downvotes: 156,
      imageUrl: 'https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=800&h=400&fit=crop',
      comments: []
    },
    {
      id: 3,
      title: 'New Study Reveals Surprising Benefits of Mediterranean Diet',
      summary: 'Researchers have found that following a Mediterranean diet can reduce the risk of heart disease by up to 30%. The study followed 10,000 participants over five years.',
      source: 'Health Today',
      sourceImage: 'https://api.dicebear.com/7.x/initials/svg?seed=HT',
      category: 'Science',
      timestamp: '6 hours ago',
      upvotes: 654,
      downvotes: 34,
      imageUrl: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&h=400&fit=crop',
      comments: []
    },
    {
      id: 4,
      title: 'Stock Markets Hit Record Highs Amid Economic Recovery',
      summary: 'Major stock indices reached all-time highs today as investors showed confidence in the ongoing economic recovery. Tech stocks led the rally with significant gains.',
      source: 'Financial Times',
      sourceImage: 'https://api.dicebear.com/7.x/initials/svg?seed=FT',
      category: 'Business',
      timestamp: '8 hours ago',
      upvotes: 423,
      downvotes: 87,
      imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop',
      comments: []
    },
    {
      id: 5,
      title: 'Space Agency Announces Plans for Mars Colony by 2035',
      summary: 'A leading space agency has unveiled ambitious plans to establish a permanent human settlement on Mars within the next decade. The project will involve multiple missions and international collaboration.',
      source: 'Space News',
      sourceImage: 'https://api.dicebear.com/7.x/initials/svg?seed=SN',
      category: 'Science',
      timestamp: '10 hours ago',
      upvotes: 1856,
      downvotes: 234,
      imageUrl: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800&h=400&fit=crop',
      comments: []
    },
    {
      id: 6,
      title: 'Major Cybersecurity Breach Affects Millions of Users',
      summary: 'A significant data breach has compromised personal information of millions of users across multiple platforms. Security experts are urging users to change their passwords immediately.',
      source: 'The Verge',
      sourceImage: 'https://api.dicebear.com/7.x/initials/svg?seed=TV',
      category: 'Technology',
      timestamp: '12 hours ago',
      upvotes: 567,
      downvotes: 45,
      imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=400&fit=crop',
      comments: []
    }
  ])

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const handleVote = (articleId: number, voteType: 'up' | 'down') => {
    const currentVote = userVotes[articleId]
    
    setArticles(articles.map(article => {
      if (article.id === articleId) {
        let newUpvotes = article.upvotes
        let newDownvotes = article.downvotes
        
        if (currentVote === voteType) {
          if (voteType === 'up') newUpvotes--
          else newDownvotes--
          setUserVotes({...userVotes, [articleId]: null})
        } else {
          if (currentVote === 'up') newUpvotes--
          if (currentVote === 'down') newDownvotes--
          
          if (voteType === 'up') newUpvotes++
          else newDownvotes++
          
          setUserVotes({...userVotes, [articleId]: voteType})
        }
        
        return {...article, upvotes: newUpvotes, downvotes: newDownvotes}
      }
      return article
    }))
  }

  const toggleSaveArticle = (articleId: number) => {
    if (savedArticles.includes(articleId)) {
      setSavedArticles(savedArticles.filter(id => id !== articleId))
    } else {
      setSavedArticles([...savedArticles, articleId])
    }
  }

  const handleShare = (article: Article) => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.summary,
        url: window.location.href
      })
    } else {
      alert('Share functionality would copy link to clipboard')
    }
  }

  const addComment = (articleId: number) => {
    if (!newComment.trim()) return
    
    setArticles(articles.map(article => {
      if (article.id === articleId) {
        const newCommentObj: Comment = {
          id: Date.now(),
          author: userProfile.name,
          authorImage: userProfile.avatar,
          content: newComment,
          timestamp: 'Just now',
          upvotes: 0,
          replies: []
        }
        return {...article, comments: [...article.comments, newCommentObj]}
      }
      return article
    }))
    
    setNewComment('')
  }

  const filteredArticles = searchQuery
    ? articles.filter(article => 
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : articles

  const ArticleCard = ({ article }: { article: Article }) => (
    <Card className="mb-4 overflow-hidden hover:shadow-lg transition-shadow">
      {article.imageUrl && (
        <div className="relative h-48 overflow-hidden">
          <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
          {article.isBreaking && (
            <Badge className="absolute top-2 left-2 bg-red-600 text-white">
              <TrendingUp className="w-3 h-3 mr-1" />
              Breaking News
            </Badge>
          )}
        </div>
      )}
      <CardHeader>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Avatar className="w-6 h-6">
              <AvatarImage src={article.sourceImage} />
              <AvatarFallback>{article.source[0]}</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium">{article.source}</span>
            <span className="text-xs text-muted-foreground">{article.timestamp}</span>
          </div>
          <Badge variant="secondary">{article.category}</Badge>
        </div>
        <CardTitle className="text-xl leading-tight cursor-pointer hover:text-primary" onClick={() => setSelectedArticle(article)}>
          {article.title}
        </CardTitle>
        <CardDescription className="text-sm mt-2">{article.summary}</CardDescription>
      </CardHeader>
      <CardFooter className="flex items-center justify-between border-t pt-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Button
              variant={userVotes[article.id] === 'up' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => handleVote(article.id, 'up')}
            >
              <ChevronUp className="w-4 h-4" />
            </Button>
            <span className="text-sm font-medium">{article.upvotes - article.downvotes}</span>
            <Button
              variant={userVotes[article.id] === 'down' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => handleVote(article.id, 'down')}
            >
              <ChevronDown className="w-4 h-4" />
            </Button>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setSelectedArticle(article)}>
            <MessageSquare className="w-4 h-4 mr-1" />
            {article.comments.length}
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={savedArticles.includes(article.id) ? 'default' : 'ghost'}
            size="sm"
            onClick={() => toggleSaveArticle(article.id)}
          >
            <Bookmark className={`w-4 h-4 ${savedArticles.includes(article.id) ? 'fill-current' : ''}`} />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => handleShare(article)}>
            <Share2 className="w-4 h-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  )

  const CommentThread = ({ comment, depth = 0 }: { comment: Comment; depth?: number }) => (
    <div className={`${depth > 0 ? 'ml-8 mt-4' : 'mt-4'}`}>
      <div className="flex gap-3">
        <Avatar className="w-8 h-8">
          <AvatarImage src={comment.authorImage} />
          <AvatarFallback>{comment.author[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-sm">{comment.author}</span>
            <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
          </div>
          <p className="text-sm mb-2">{comment.content}</p>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="h-7 text-xs">
              <ChevronUp className="w-3 h-3 mr-1" />
              {comment.upvotes}
            </Button>
            <Button variant="ghost" size="sm" className="h-7 text-xs">
              Reply
            </Button>
          </div>
        </div>
      </div>
      {comment.replies.map(reply => (
        <CommentThread key={reply.id} comment={reply} depth={depth + 1} />
      ))}
    </div>
  )

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="bg-background text-foreground min-h-screen">
        <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
                NewsHub
              </h1>
            </div>
            
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <Input
                type="search"
                placeholder="Search news..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Toggle theme"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </Button>
              
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative">
                    <Bell className="w-5 h-5" />
                    {notifications.length > 0 && (
                      <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full" />
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Notifications</SheetTitle>
                    <SheetDescription>Stay updated with breaking news</SheetDescription>
                  </SheetHeader>
                  <div className="mt-4 space-y-4">
                    {notifications.map((notif, idx) => (
                      <div key={idx} className="p-3 border rounded-lg">
                        <p className="text-sm">{notif}</p>
                      </div>
                    ))}
                  </div>
                </SheetContent>
              </Sheet>

              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Settings className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Settings</SheetTitle>
                    <SheetDescription>Customize your experience</SheetDescription>
                  </SheetHeader>
                  <div className="mt-6 space-y-6">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="dark-mode">Dark Mode</Label>
                      <Switch
                        id="dark-mode"
                        checked={darkMode}
                        onCheckedChange={setDarkMode}
                      />
                    </div>
                    <Separator />
                    <div>
                      <h3 className="font-medium mb-3">Followed Topics</h3>
                      <div className="flex flex-wrap gap-2">
                        {userProfile.followedTopics.map(topic => (
                          <Badge key={topic} variant="secondary">{topic}</Badge>
                        ))}
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <h3 className="font-medium mb-3">Followed Sources</h3>
                      <div className="flex flex-wrap gap-2">
                        {userProfile.followedSources.map(source => (
                          <Badge key={source} variant="outline">{source}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-6 pb-24 md:pb-6">
          <div className="md:hidden mb-4">
            <Input
              type="search"
              placeholder="Search news..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full"
            />
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="hidden md:flex w-full justify-start mb-6">
              <TabsTrigger value="home">For You</TabsTrigger>
              <TabsTrigger value="trending">Trending</TabsTrigger>
              <TabsTrigger value="saved">Saved</TabsTrigger>
              <TabsTrigger value="profile">Profile</TabsTrigger>
            </TabsList>

            <TabsContent value="home" className="mt-0">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  {filteredArticles.map(article => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                </div>
                <div className="hidden lg:block">
                  <Card className="sticky top-20">
                    <CardHeader>
                      <CardTitle>Trending Topics</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {['AI & Machine Learning', 'Climate Change', 'Space Exploration', 'Cryptocurrency', 'Healthcare'].map((topic, idx) => (
                          <div key={idx} className="flex items-center justify-between p-2 hover:bg-accent rounded-lg cursor-pointer">
                            <span className="text-sm font-medium">{topic}</span>
                            <Badge variant="secondary">{Math.floor(Math.random() * 1000)}+</Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="trending" className="mt-0">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {articles.sort((a, b) => (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes)).map(article => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="saved" className="mt-0">
              {savedArticles.length === 0 ? (
                <Card className="p-12 text-center">
                  <Bookmark className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-medium mb-2">No saved articles</h3>
                  <p className="text-sm text-muted-foreground">Articles you save will appear here</p>
                </Card>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {articles.filter(a => savedArticles.includes(a.id)).map(article => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="profile" className="mt-0">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <Avatar className="w-20 h-20">
                      <AvatarImage src={userProfile.avatar} />
                      <AvatarFallback>{userProfile.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle>{userProfile.name}</CardTitle>
                      <CardDescription>{userProfile.username}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm mb-6">{userProfile.bio}</p>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-medium mb-2">Followed Topics</h3>
                      <div className="flex flex-wrap gap-2">
                        {userProfile.followedTopics.map(topic => (
                          <Badge key={topic} variant="secondary">{topic}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-medium mb-2">Followed Sources</h3>
                      <div className="flex flex-wrap gap-2">
                        {userProfile.followedSources.map(source => (
                          <Badge key={source} variant="outline">{source}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>

        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t bg-background">
          <div className="flex items-center justify-around h-16">
            <Button
              variant={activeTab === 'home' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('home')}
              className="flex-col h-full gap-1"
            >
              <Home className="w-5 h-5" />
              <span className="text-xs">Home</span>
            </Button>
            <Button
              variant={activeTab === 'trending' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('trending')}
              className="flex-col h-full gap-1"
            >
              <TrendingUp className="w-5 h-5" />
              <span className="text-xs">Trending</span>
            </Button>
            <Button
              variant={activeTab === 'saved' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('saved')}
              className="flex-col h-full gap-1"
            >
              <Bookmark className="w-5 h-5" />
              <span className="text-xs">Saved</span>
            </Button>
            <Button
              variant={activeTab === 'profile' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('profile')}
              className="flex-col h-full gap-1"
            >
              <User className="w-5 h-5" />
              <span className="text-xs">Profile</span>
            </Button>
          </div>
        </nav>

        {selectedArticle && (
          <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" onClick={() => setSelectedArticle(null)}>
            <div className="fixed inset-y-0 right-0 w-full md:w-2/3 lg:w-1/2 bg-background border-l shadow-lg" onClick={(e) => e.stopPropagation()}>
              <ScrollArea className="h-full">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold">Article Details</h2>
                    <Button variant="ghost" size="icon" onClick={() => setSelectedArticle(null)}>
                      ×
                    </Button>
                  </div>
                  
                  {selectedArticle.imageUrl && (
                    <img src={selectedArticle.imageUrl} alt={selectedArticle.title} className="w-full h-64 object-cover rounded-lg mb-4" />
                  )}
                  
                  <div className="flex items-center gap-2 mb-4">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={selectedArticle.sourceImage} />
                      <AvatarFallback>{selectedArticle.source[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{selectedArticle.source}</p>
                      <p className="text-xs text-muted-foreground">{selectedArticle.timestamp}</p>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3">{selectedArticle.title}</h3>
                  <p className="text-sm text-muted-foreground mb-6">{selectedArticle.summary}</p>
                  
                  <Separator className="my-6" />
                  
                  <div>
                    <h4 className="font-semibold mb-4">Comments ({selectedArticle.comments.length})</h4>
                    
                    <div className="mb-4">
                      <Textarea
                        placeholder="Share your thoughts..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        className="mb-2"
                      />
                      <Button onClick={() => addComment(selectedArticle.id)}>Post Comment</Button>
                    </div>
                    
                    <div className="space-y-4">
                      {selectedArticle.comments.map(comment => (
                        <CommentThread key={comment.id} comment={comment} />
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollArea>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
