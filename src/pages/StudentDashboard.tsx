import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ShoppingBag, Users, User, LogOut, Bell, Calendar, TrendingUp } from 'lucide-react';
import Navigation from '@/components/Navigation';

export default function StudentDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const recentActivities = [
  { type: 'note', title: 'New Data Structures notes uploaded', professor: 'Dr. Sanil Gandhi', time: '2 hours ago' },
  { type: 'bazaar', title: 'Someone interested in your Laptop', item: 'MacBook Pro', time: '4 hours ago' },
  { type: 'assignment', title: 'Assignment due tomorrow', subject: 'Software Engineering', time: '1 day ago' }];


  const upcomingDeadlines = [
  { subject: 'Data Structures', assignment: 'Tree Implementation', dueDate: 'Tomorrow' },
  { subject: 'Software Engineering', assignment: 'Project Report', dueDate: '3 days' },
  { subject: 'Database Management', assignment: 'SQL Queries', dueDate: '1 week' }];


  const quickStats = [
  { label: 'Courses Enrolled', value: '6', icon: BookOpen, color: 'text-blue-600' },
  { label: 'Items Listed', value: '3', icon: ShoppingBag, color: 'text-green-600' },
  { label: 'Alumni Connections', value: '12', icon: Users, color: 'text-purple-600' },
  { label: 'Notes Downloaded', value: '45', icon: TrendingUp, color: 'text-orange-600' }];


  return (
    <div className="min-h-screen bg-gray-50" data-id="hzzcxl1r3" data-path="src/pages/StudentDashboard.tsx">
      <Navigation data-id="cid7um9n4" data-path="src/pages/StudentDashboard.tsx" />
      
      <div className="max-w-7xl mx-auto p-6" data-id="nk2lr2e6p" data-path="src/pages/StudentDashboard.tsx">
        {/* Header */}
        <div className="mb-8" data-id="l3vxmpkz4" data-path="src/pages/StudentDashboard.tsx">
          <div className="flex items-center justify-between" data-id="9xnrw8luy" data-path="src/pages/StudentDashboard.tsx">
            <div data-id="ywn23k0bm" data-path="src/pages/StudentDashboard.tsx">
              <h1 className="text-3xl font-bold text-gray-900" data-id="pl1q4plnk" data-path="src/pages/StudentDashboard.tsx">Welcome back, {user?.name}!</h1>
              <p className="text-gray-600 mt-1" data-id="o9adaaliy" data-path="src/pages/StudentDashboard.tsx">Here's what's happening in your college hub today.</p>
            </div>
            <div className="flex items-center gap-4" data-id="ksxy252o5" data-path="src/pages/StudentDashboard.tsx">
              <Button variant="outline" size="icon" data-id="wxkq5mldv" data-path="src/pages/StudentDashboard.tsx">
                <Bell className="w-4 h-4" data-id="jsoaxfsmo" data-path="src/pages/StudentDashboard.tsx" />
              </Button>
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center" data-id="szru0bnm5" data-path="src/pages/StudentDashboard.tsx">
                <User className="w-6 h-6 text-gray-500" data-id="x1a3y2ryf" data-path="src/pages/StudentDashboard.tsx" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" data-id="u334d7ojx" data-path="src/pages/StudentDashboard.tsx">
          {quickStats.map((stat, index) =>
          <Card key={index} className="hover:shadow-lg transition-shadow" data-id="nzw8p48sz" data-path="src/pages/StudentDashboard.tsx">
              <CardContent className="p-6" data-id="rgfa5lcld" data-path="src/pages/StudentDashboard.tsx">
                <div className="flex items-center justify-between" data-id="6bi4swibo" data-path="src/pages/StudentDashboard.tsx">
                  <div data-id="1riw8etgs" data-path="src/pages/StudentDashboard.tsx">
                    <p className="text-sm font-medium text-gray-600" data-id="c8ayhxg9a" data-path="src/pages/StudentDashboard.tsx">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900" data-id="mnmjf4moc" data-path="src/pages/StudentDashboard.tsx">{stat.value}</p>
                  </div>
                  <stat.icon className={`w-8 h-8 ${stat.color}`} data-id="h0gf5mmg5" data-path="src/pages/StudentDashboard.tsx" />
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8" data-id="k2pzhogpa" data-path="src/pages/StudentDashboard.tsx">
          {/* Main Actions */}
          <div className="lg:col-span-2 space-y-6" data-id="mfhf7dg1v" data-path="src/pages/StudentDashboard.tsx">
            {/* Profile Card */}
            <Card className="shadow-lg" data-id="5akczvek9" data-path="src/pages/StudentDashboard.tsx">
              <CardHeader data-id="6rtxq1ipd" data-path="src/pages/StudentDashboard.tsx">
                <CardTitle className="flex items-center gap-2" data-id="veyc3t3uu" data-path="src/pages/StudentDashboard.tsx">
                  <User className="w-5 h-5" data-id="b539t7h2p" data-path="src/pages/StudentDashboard.tsx" />
                  Profile Overview
                </CardTitle>
              </CardHeader>
              <CardContent data-id="sc0u9lp0v" data-path="src/pages/StudentDashboard.tsx">
                <div className="flex items-center gap-6" data-id="i8viz9uou" data-path="src/pages/StudentDashboard.tsx">
                  <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center" data-id="d56i2ttq2" data-path="src/pages/StudentDashboard.tsx">
                    <User className="w-10 h-10 text-gray-500" data-id="wiuf3r16o" data-path="src/pages/StudentDashboard.tsx" />
                  </div>
                  <div className="flex-1" data-id="13wd9pwbt" data-path="src/pages/StudentDashboard.tsx">
                    <h3 className="text-xl font-semibold" data-id="b85h3ijrh" data-path="src/pages/StudentDashboard.tsx">{user?.name}</h3>
                    <p className="text-gray-600" data-id="7fyfdkfwv" data-path="src/pages/StudentDashboard.tsx">PRN: {user?.prn}</p>
                    <p className="text-gray-600" data-id="0qfl4wlsx" data-path="src/pages/StudentDashboard.tsx">{user?.department}</p>
                    <Badge variant="outline" className="mt-2" data-id="1xxq2ptki" data-path="src/pages/StudentDashboard.tsx">{user?.year}</Badge>
                  </div>
                  <Button variant="outline" onClick={() => navigate('/profile')} data-id="tzau0niw1" data-path="src/pages/StudentDashboard.tsx">
                    Edit Profile
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Main Features */}
            <div className="grid md:grid-cols-3 gap-6" data-id="i0yyoszfk" data-path="src/pages/StudentDashboard.tsx">
              <Card className="cursor-pointer hover:shadow-lg transition-all transform hover:-translate-y-1"
              onClick={() => navigate('/elearning')} data-id="8d90fkio9" data-path="src/pages/StudentDashboard.tsx">
                <CardHeader className="text-center" data-id="k3el2aavi" data-path="src/pages/StudentDashboard.tsx">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4" data-id="hhng4wmok" data-path="src/pages/StudentDashboard.tsx">
                    <BookOpen className="w-8 h-8 text-blue-600" data-id="epgi8tezf" data-path="src/pages/StudentDashboard.tsx" />
                  </div>
                  <CardTitle className="text-blue-600" data-id="1rn01ia5r" data-path="src/pages/StudentDashboard.tsx">E-Learning</CardTitle>
                  <CardDescription data-id="pc6bik4o9" data-path="src/pages/StudentDashboard.tsx">
                    Access course materials, notes, and assignments from all departments
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="cursor-pointer hover:shadow-lg transition-all transform hover:-translate-y-1"
              onClick={() => navigate('/college-bazaar')} data-id="r3t72bynb" data-path="src/pages/StudentDashboard.tsx">
                <CardHeader className="text-center" data-id="qjtchy5lo" data-path="src/pages/StudentDashboard.tsx">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4" data-id="664zz43gh" data-path="src/pages/StudentDashboard.tsx">
                    <ShoppingBag className="w-8 h-8 text-green-600" data-id="ly6wnkfnk" data-path="src/pages/StudentDashboard.tsx" />
                  </div>
                  <CardTitle className="text-green-600" data-id="jbvru8vgn" data-path="src/pages/StudentDashboard.tsx">College Bazaar</CardTitle>
                  <CardDescription data-id="jy74xhezw" data-path="src/pages/StudentDashboard.tsx">
                    Buy and sell used items like books, laptops, and more with fellow students
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="cursor-pointer hover:shadow-lg transition-all transform hover:-translate-y-1"
              onClick={() => navigate('/alumni-network')} data-id="wyfy8siz2" data-path="src/pages/StudentDashboard.tsx">
                <CardHeader className="text-center" data-id="5jcj1k7q7" data-path="src/pages/StudentDashboard.tsx">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4" data-id="c8o59eqq1" data-path="src/pages/StudentDashboard.tsx">
                    <Users className="w-8 h-8 text-purple-600" data-id="0xf95djb7" data-path="src/pages/StudentDashboard.tsx" />
                  </div>
                  <CardTitle className="text-purple-600" data-id="ocae3cx1r" data-path="src/pages/StudentDashboard.tsx">Alumni Network</CardTitle>
                  <CardDescription data-id="y90y7v68a" data-path="src/pages/StudentDashboard.tsx">
                    Connect with alumni for mentorship, internships, and career guidance
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6" data-id="8xda8azso" data-path="src/pages/StudentDashboard.tsx">
            {/* Recent Activities */}
            <Card data-id="14nmkyqbv" data-path="src/pages/StudentDashboard.tsx">
              <CardHeader data-id="cr38cm2ec" data-path="src/pages/StudentDashboard.tsx">
                <CardTitle className="flex items-center gap-2" data-id="tvvrr3pnh" data-path="src/pages/StudentDashboard.tsx">
                  <Bell className="w-5 h-5" data-id="dmhwk6cbq" data-path="src/pages/StudentDashboard.tsx" />
                  Recent Activities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4" data-id="77zsqvxf7" data-path="src/pages/StudentDashboard.tsx">
                {recentActivities.map((activity, index) =>
                <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg" data-id="64x5f4gr0" data-path="src/pages/StudentDashboard.tsx">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'note' ? 'bg-blue-500' :
                  activity.type === 'bazaar' ? 'bg-green-500' : 'bg-orange-500'}`
                  } data-id="sdo9z255v" data-path="src/pages/StudentDashboard.tsx" />
                    <div className="flex-1" data-id="8b6forn0l" data-path="src/pages/StudentDashboard.tsx">
                      <p className="text-sm font-medium" data-id="eni36phpn" data-path="src/pages/StudentDashboard.tsx">{activity.title}</p>
                      <p className="text-xs text-gray-600" data-id="399xa0p05" data-path="src/pages/StudentDashboard.tsx">{activity.professor || activity.item || activity.subject}</p>
                      <p className="text-xs text-gray-500" data-id="4yvrckpzx" data-path="src/pages/StudentDashboard.tsx">{activity.time}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Upcoming Deadlines */}
            <Card data-id="flxyvoyl7" data-path="src/pages/StudentDashboard.tsx">
              <CardHeader data-id="b5mggtlky" data-path="src/pages/StudentDashboard.tsx">
                <CardTitle className="flex items-center gap-2" data-id="gbhkm3pmv" data-path="src/pages/StudentDashboard.tsx">
                  <Calendar className="w-5 h-5" data-id="xy09lmsiz" data-path="src/pages/StudentDashboard.tsx" />
                  Upcoming Deadlines
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3" data-id="djm5c8t4u" data-path="src/pages/StudentDashboard.tsx">
                {upcomingDeadlines.map((deadline, index) =>
                <div key={index} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg" data-id="moupgdovo" data-path="src/pages/StudentDashboard.tsx">
                    <div data-id="fl0wlqicx" data-path="src/pages/StudentDashboard.tsx">
                      <p className="text-sm font-medium" data-id="lnaxacyah" data-path="src/pages/StudentDashboard.tsx">{deadline.subject}</p>
                      <p className="text-xs text-gray-600" data-id="wci9ijgjf" data-path="src/pages/StudentDashboard.tsx">{deadline.assignment}</p>
                    </div>
                    <Badge variant={deadline.dueDate === 'Tomorrow' ? 'destructive' : 'outline'} data-id="m07w6qmuz" data-path="src/pages/StudentDashboard.tsx">
                      {deadline.dueDate}
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>);

}