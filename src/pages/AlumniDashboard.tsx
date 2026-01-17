import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Users, MessageCircle, Briefcase, TrendingUp, Bell, User } from 'lucide-react';
import Navigation from '@/components/Navigation';

export default function AlumniDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const recentMessages = [
  { from: 'Rahul Sharma', message: 'Interested in Software Engineering internship...', time: '2 hours ago', type: 'internship' },
  { from: 'Priya Patel', message: 'Need guidance for career transition...', time: '5 hours ago', type: 'mentorship' },
  { from: 'Amit Kumar', message: 'Questions about product management...', time: '1 day ago', type: 'advice' }];


  const mentorshipRequests = [
  { student: 'Sneha Joshi', department: 'Computer Engineering', year: 'Third Year', topic: 'Web Development Career Path' },
  { student: 'Arjun Mehta', department: 'Computer Engineering', year: 'Fourth Year', topic: 'Data Science Transition' },
  { student: 'Kavya Singh', department: 'Information Technology', year: 'Second Year', topic: 'Internship Guidance' }];


  const quickStats = [
  { label: 'Students Mentored', value: '24', icon: Users, color: 'text-blue-600' },
  { label: 'Messages Received', value: '89', icon: MessageCircle, color: 'text-green-600' },
  { label: 'Job Referrals', value: '12', icon: Briefcase, color: 'text-purple-600' },
  { label: 'Profile Views', value: '156', icon: TrendingUp, color: 'text-orange-600' }];


  return (
    <div className="min-h-screen bg-gray-50" data-id="qnf1kbp2f" data-path="src/pages/AlumniDashboard.tsx">
      <Navigation data-id="xubp822m6" data-path="src/pages/AlumniDashboard.tsx" />
      
      <div className="max-w-7xl mx-auto p-6" data-id="27aicse48" data-path="src/pages/AlumniDashboard.tsx">
        {/* Header */}
        <div className="mb-8" data-id="onr6pws18" data-path="src/pages/AlumniDashboard.tsx">
          <div className="flex items-center justify-between" data-id="vcf7quq44" data-path="src/pages/AlumniDashboard.tsx">
            <div data-id="itm4ogset" data-path="src/pages/AlumniDashboard.tsx">
              <h1 className="text-3xl font-bold text-gray-900" data-id="aotvc1r9y" data-path="src/pages/AlumniDashboard.tsx">Alumni Dashboard</h1>
              <p className="text-gray-600 mt-1" data-id="bs6zdk9g0" data-path="src/pages/AlumniDashboard.tsx">Welcome back, {user?.name}! Connect with the next generation.</p>
            </div>
            <div className="flex items-center gap-4" data-id="i6tavtq0b" data-path="src/pages/AlumniDashboard.tsx">
              <Button variant="outline" size="icon" data-id="k9u5ocx1s" data-path="src/pages/AlumniDashboard.tsx">
                <Bell className="w-4 h-4" data-id="ykpg02ha3" data-path="src/pages/AlumniDashboard.tsx" />
              </Button>
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center" data-id="33zcs0801" data-path="src/pages/AlumniDashboard.tsx">
                <User className="w-6 h-6 text-gray-500" data-id="0ww4gj1st" data-path="src/pages/AlumniDashboard.tsx" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" data-id="og4u2cxux" data-path="src/pages/AlumniDashboard.tsx">
          {quickStats.map((stat, index) =>
          <Card key={index} className="hover:shadow-lg transition-shadow" data-id="8lie4zh34" data-path="src/pages/AlumniDashboard.tsx">
              <CardContent className="p-6" data-id="6jgmj2y8v" data-path="src/pages/AlumniDashboard.tsx">
                <div className="flex items-center justify-between" data-id="xgna9jmpb" data-path="src/pages/AlumniDashboard.tsx">
                  <div data-id="idv64aupi" data-path="src/pages/AlumniDashboard.tsx">
                    <p className="text-sm font-medium text-gray-600" data-id="570u8ignv" data-path="src/pages/AlumniDashboard.tsx">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900" data-id="qzp5dnvmf" data-path="src/pages/AlumniDashboard.tsx">{stat.value}</p>
                  </div>
                  <stat.icon className={`w-8 h-8 ${stat.color}`} data-id="xonx9zcak" data-path="src/pages/AlumniDashboard.tsx" />
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8" data-id="imwznwi59" data-path="src/pages/AlumniDashboard.tsx">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6" data-id="r23ytgp95" data-path="src/pages/AlumniDashboard.tsx">
            {/* Profile Card */}
            <Card className="shadow-lg" data-id="236kcr0t5" data-path="src/pages/AlumniDashboard.tsx">
              <CardHeader data-id="cbm0cx7bb" data-path="src/pages/AlumniDashboard.tsx">
                <CardTitle className="flex items-center gap-2" data-id="0cw2wy2gq" data-path="src/pages/AlumniDashboard.tsx">
                  <User className="w-5 h-5" data-id="s69y4avze" data-path="src/pages/AlumniDashboard.tsx" />
                  Professional Profile
                </CardTitle>
              </CardHeader>
              <CardContent data-id="m17nxgi5o" data-path="src/pages/AlumniDashboard.tsx">
                <div className="flex items-center gap-6" data-id="3wcit8vaf" data-path="src/pages/AlumniDashboard.tsx">
                  <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center" data-id="p7ckc6to0" data-path="src/pages/AlumniDashboard.tsx">
                    <User className="w-10 h-10 text-gray-500" data-id="403qkycaa" data-path="src/pages/AlumniDashboard.tsx" />
                  </div>
                  <div className="flex-1" data-id="kbg1825a3" data-path="src/pages/AlumniDashboard.tsx">
                    <h3 className="text-xl font-semibold" data-id="qa7xrda6h" data-path="src/pages/AlumniDashboard.tsx">{user?.name}</h3>
                    <p className="text-gray-600" data-id="x2ssrzkth" data-path="src/pages/AlumniDashboard.tsx">Alumni ID: {user?.prn}</p>
                    <p className="text-gray-600" data-id="jic1zsjlw" data-path="src/pages/AlumniDashboard.tsx">Graduated from {user?.department}</p>
                    <div className="mt-2 flex gap-2" data-id="gcl5de547" data-path="src/pages/AlumniDashboard.tsx">
                      <Badge variant="outline" data-id="2zgs9qs8x" data-path="src/pages/AlumniDashboard.tsx">Alumni</Badge>
                      <Badge variant="outline" data-id="vl0rimxbu" data-path="src/pages/AlumniDashboard.tsx">Mentor</Badge>
                    </div>
                  </div>
                  <Button variant="outline" onClick={() => navigate('/profile')} data-id="k65lxsc5y" data-path="src/pages/AlumniDashboard.tsx">
                    Edit Profile
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Alumni Network Access */}
            <Card className="cursor-pointer hover:shadow-lg transition-all transform hover:-translate-y-1"
            onClick={() => navigate('/alumni-network')} data-id="swhf150m5" data-path="src/pages/AlumniDashboard.tsx">
              <CardHeader className="text-center" data-id="k0mjbhz12" data-path="src/pages/AlumniDashboard.tsx">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4" data-id="abpg556ry" data-path="src/pages/AlumniDashboard.tsx">
                  <Users className="w-8 h-8 text-purple-600" data-id="g9q1b4vfa" data-path="src/pages/AlumniDashboard.tsx" />
                </div>
                <CardTitle className="text-purple-600" data-id="9u4ij8qzu" data-path="src/pages/AlumniDashboard.tsx">Alumni Network</CardTitle>
                <CardDescription data-id="haonutwoa" data-path="src/pages/AlumniDashboard.tsx">
                  Connect with fellow alumni and current students for mentorship, networking, and career opportunities
                </CardDescription>
              </CardHeader>
              <CardContent data-id="bw7gludfj" data-path="src/pages/AlumniDashboard.tsx">
                <div className="grid grid-cols-3 gap-4 text-center" data-id="gh7c69rr6" data-path="src/pages/AlumniDashboard.tsx">
                  <div data-id="7fwa0bbvb" data-path="src/pages/AlumniDashboard.tsx">
                    <p className="text-2xl font-bold text-purple-600" data-id="1xq9s9u6y" data-path="src/pages/AlumniDashboard.tsx">150+</p>
                    <p className="text-sm text-gray-600" data-id="iz60r6az3" data-path="src/pages/AlumniDashboard.tsx">Alumni</p>
                  </div>
                  <div data-id="o4mk4dqit" data-path="src/pages/AlumniDashboard.tsx">
                    <p className="text-2xl font-bold text-blue-600" data-id="pijls4uk3" data-path="src/pages/AlumniDashboard.tsx">500+</p>
                    <p className="text-sm text-gray-600" data-id="htqb4066p" data-path="src/pages/AlumniDashboard.tsx">Students</p>
                  </div>
                  <div data-id="ma8bie8w0" data-path="src/pages/AlumniDashboard.tsx">
                    <p className="text-2xl font-bold text-green-600" data-id="abxlebox6" data-path="src/pages/AlumniDashboard.tsx">75+</p>
                    <p className="text-sm text-gray-600" data-id="cvjpw2dxs" data-path="src/pages/AlumniDashboard.tsx">Companies</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Mentorship Requests */}
            <Card data-id="bp997qid9" data-path="src/pages/AlumniDashboard.tsx">
              <CardHeader data-id="9h2smeel7" data-path="src/pages/AlumniDashboard.tsx">
                <CardTitle data-id="86earf9zm" data-path="src/pages/AlumniDashboard.tsx">Pending Mentorship Requests</CardTitle>
                <CardDescription data-id="59903r03d" data-path="src/pages/AlumniDashboard.tsx">Students seeking your guidance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4" data-id="kaahss9au" data-path="src/pages/AlumniDashboard.tsx">
                {mentorshipRequests.map((request, index) =>
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg" data-id="5vh665ri2" data-path="src/pages/AlumniDashboard.tsx">
                    <div className="flex items-center gap-4" data-id="4vvp25ssd" data-path="src/pages/AlumniDashboard.tsx">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center" data-id="zhvj3m683" data-path="src/pages/AlumniDashboard.tsx">
                        <User className="w-5 h-5 text-gray-500" data-id="5dqt72jes" data-path="src/pages/AlumniDashboard.tsx" />
                      </div>
                      <div data-id="w6su3ne1i" data-path="src/pages/AlumniDashboard.tsx">
                        <h4 className="font-semibold" data-id="u9zfvmdze" data-path="src/pages/AlumniDashboard.tsx">{request.student}</h4>
                        <p className="text-sm text-gray-600" data-id="dimp6qgxl" data-path="src/pages/AlumniDashboard.tsx">{request.department} - {request.year}</p>
                        <p className="text-sm text-gray-500" data-id="dwz194q2c" data-path="src/pages/AlumniDashboard.tsx">{request.topic}</p>
                      </div>
                    </div>
                    <div className="flex gap-2" data-id="bwazj7a6z" data-path="src/pages/AlumniDashboard.tsx">
                      <Button size="sm" variant="outline" data-id="9vcspyf9m" data-path="src/pages/AlumniDashboard.tsx">Decline</Button>
                      <Button size="sm" data-id="uho7nnxho" data-path="src/pages/AlumniDashboard.tsx">Accept</Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6" data-id="6qc462m5d" data-path="src/pages/AlumniDashboard.tsx">
            {/* Recent Messages */}
            <Card data-id="z8s6852gp" data-path="src/pages/AlumniDashboard.tsx">
              <CardHeader data-id="3vrlnup9t" data-path="src/pages/AlumniDashboard.tsx">
                <CardTitle className="flex items-center gap-2" data-id="zjjccxldn" data-path="src/pages/AlumniDashboard.tsx">
                  <MessageCircle className="w-5 h-5" data-id="h0mn7y5st" data-path="src/pages/AlumniDashboard.tsx" />
                  Recent Messages
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4" data-id="btxcjvx6b" data-path="src/pages/AlumniDashboard.tsx">
                {recentMessages.map((message, index) =>
                <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg" data-id="x35aosf9m" data-path="src/pages/AlumniDashboard.tsx">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center" data-id="g7339that" data-path="src/pages/AlumniDashboard.tsx">
                      <User className="w-4 h-4 text-gray-500" data-id="ubxjrq9c9" data-path="src/pages/AlumniDashboard.tsx" />
                    </div>
                    <div className="flex-1" data-id="lzpjibdnb" data-path="src/pages/AlumniDashboard.tsx">
                      <div className="flex items-center gap-2" data-id="h0t9lt6yh" data-path="src/pages/AlumniDashboard.tsx">
                        <p className="text-sm font-medium" data-id="iqoqonb0z" data-path="src/pages/AlumniDashboard.tsx">{message.from}</p>
                        <Badge variant="outline" className="text-xs" data-id="hsbjvkixh" data-path="src/pages/AlumniDashboard.tsx">
                          {message.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 mt-1" data-id="bztwr7cos" data-path="src/pages/AlumniDashboard.tsx">{message.message}</p>
                      <p className="text-xs text-gray-500 mt-1" data-id="5ed7x7k9y" data-path="src/pages/AlumniDashboard.tsx">{message.time}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card data-id="wyc80xt9y" data-path="src/pages/AlumniDashboard.tsx">
              <CardHeader data-id="3a0kh862c" data-path="src/pages/AlumniDashboard.tsx">
                <CardTitle data-id="01o41e3sq" data-path="src/pages/AlumniDashboard.tsx">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3" data-id="ljczoesra" data-path="src/pages/AlumniDashboard.tsx">
                <Button className="w-full justify-start" variant="outline" data-id="2shwlw7zj" data-path="src/pages/AlumniDashboard.tsx">
                  <Briefcase className="w-4 h-4 mr-2" data-id="dh68k39gw" data-path="src/pages/AlumniDashboard.tsx" />
                  Post Job Opening
                </Button>
                <Button className="w-full justify-start" variant="outline" data-id="8br3g7czr" data-path="src/pages/AlumniDashboard.tsx">
                  <Users className="w-4 h-4 mr-2" data-id="3vyyhyuih" data-path="src/pages/AlumniDashboard.tsx" />
                  Find Alumni
                </Button>
                <Button className="w-full justify-start" variant="outline" data-id="lzlx2brhw" data-path="src/pages/AlumniDashboard.tsx">
                  <MessageCircle className="w-4 h-4 mr-2" data-id="ktbgbciig" data-path="src/pages/AlumniDashboard.tsx" />
                  Message Students
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>);

}