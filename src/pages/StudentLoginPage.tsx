import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';
import { GraduationCap, BookOpen, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FormData {
  name: string;
  prn: string;
  email: string;
  department: string;
  year: string;
  username: string;
  password: string;
}

const departments = [
'Computer Engineering',
'Mechanical Engineering',
'Electrical Engineering',
'Civil Engineering',
'Electronics & Telecommunication',
'Information Technology'];


const years = ['First Year', 'Second Year', 'Third Year', 'Fourth Year'];

export default function StudentLoginPage() {
  const { login } = useAuth();
  const [activeTab, setActiveTab] = useState('login');
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [registerData, setRegisterData] = useState<FormData>({
    name: '',
    prn: '',
    email: '',
    department: '',
    year: '',
    username: '',
    password: ''
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!loginData.username || !loginData.password) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive"
      });
      return;
    }

    const mockUser = {
      id: Date.now().toString(),
      name: ' User',
      prn: 'PRNXXX',
      email: loginData.username + '@college.edu',
      department: 'Computer Engineering',
      year: 'Third Year',
      username: loginData.username,
      role: 'student'
    };

    login(mockUser);
    toast({
      title: "Login Successful",
      description: `Welcome to CollegeHUB, ${mockUser.name}!`
    });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    const requiredFields = Object.values(registerData).every((value) => value !== '');

    if (!requiredFields) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const newUser = {
      id: Date.now().toString(),
      ...registerData,
      role: 'student'
    };

    login(newUser);
    toast({
      title: "Registration Successful",
      description: `Welcome to CollegeHUB, ${newUser.name}!`
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" data-id="i8sooixsx" data-path="src/pages/StudentLoginPage.tsx">
      <div className="w-full max-w-2xl" data-id="tcy8rfe9h" data-path="src/pages/StudentLoginPage.tsx">
        {/* Header */}
        <div className="text-center mb-8" data-id="fxfvfuc5d" data-path="src/pages/StudentLoginPage.tsx">
          <div className="flex items-center justify-center gap-3 mb-4" data-id="m6itgxnm6" data-path="src/pages/StudentLoginPage.tsx">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center" data-id="84rqbf3l4" data-path="src/pages/StudentLoginPage.tsx">
              <GraduationCap className="w-6 h-6 text-white" data-id="5nbdpai2h" data-path="src/pages/StudentLoginPage.tsx" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent" data-id="8kxg7ejy6" data-path="src/pages/StudentLoginPage.tsx">
              CollegeHUB
            </h1>
          </div>
          <h2 className="text-2xl font-bold text-blue-600 mb-2" data-id="wlxjcx2t3" data-path="src/pages/StudentLoginPage.tsx">Student Portal</h2>
          <p className="text-lg text-gray-600 mb-6" data-id="fu1pl5ud0" data-path="src/pages/StudentLoginPage.tsx">Access E-Learning & College Bazaar</p>
          
          <div className="flex justify-center gap-4 mb-6" data-id="cygel96g7" data-path="src/pages/StudentLoginPage.tsx">
            <Badge variant="outline" className="px-4 py-2" data-id="6wbr7j3fa" data-path="src/pages/StudentLoginPage.tsx">
              <BookOpen className="w-4 h-4 mr-2" data-id="kdqlq427x" data-path="src/pages/StudentLoginPage.tsx" />
              E-Learning Platform
            </Badge>
            <Badge variant="outline" className="px-4 py-2" data-id="lwusc5ekp" data-path="src/pages/StudentLoginPage.tsx">
              <Users className="w-4 h-4 mr-2" data-id="7hy58n8di" data-path="src/pages/StudentLoginPage.tsx" />
              College Bazaar
            </Badge>
          </div>

          <div className="flex justify-center mb-6" data-id="i6ntkp5ln" data-path="src/pages/StudentLoginPage.tsx">
            <Link to="/alumni-login" className="text-purple-600 hover:text-purple-700 flex items-center gap-2 text-sm" data-id="qu8ol9j27" data-path="src/pages/StudentLoginPage.tsx">
              Looking for Alumni Portal? <ArrowRight className="w-4 h-4" data-id="qgubp6qv8" data-path="src/pages/StudentLoginPage.tsx" />
            </Link>
          </div>
        </div>

        <Card className="shadow-xl" data-id="np6n99hcy" data-path="src/pages/StudentLoginPage.tsx">
          <CardHeader className="text-center" data-id="y8tt8nonq" data-path="src/pages/StudentLoginPage.tsx">
            <CardTitle className="text-2xl text-blue-600" data-id="4nt06jld0" data-path="src/pages/StudentLoginPage.tsx">Student Access</CardTitle>
            <CardDescription data-id="yz9vr0988" data-path="src/pages/StudentLoginPage.tsx">Login or register to access your student dashboard</CardDescription>
          </CardHeader>
          <CardContent data-id="m9maelk36" data-path="src/pages/StudentLoginPage.tsx">
            <Tabs value={activeTab} onValueChange={setActiveTab} data-id="2y5xvg64e" data-path="src/pages/StudentLoginPage.tsx">
              <TabsList className="grid w-full grid-cols-2" data-id="qw9d6beyv" data-path="src/pages/StudentLoginPage.tsx">
                <TabsTrigger value="login" data-id="jgtug4t2f" data-path="src/pages/StudentLoginPage.tsx">Login</TabsTrigger>
                <TabsTrigger value="register" data-id="jse82mtf0" data-path="src/pages/StudentLoginPage.tsx">Register</TabsTrigger>
              </TabsList>
              
              <TabsContent value="login" data-id="dv62brw9q" data-path="src/pages/StudentLoginPage.tsx">
                <form onSubmit={handleLogin} className="space-y-4" data-id="1i3nuzcto" data-path="src/pages/StudentLoginPage.tsx">
                  <div data-id="z0v8cxqx0" data-path="src/pages/StudentLoginPage.tsx">
                    <Label htmlFor="username" data-id="o3v9no4es" data-path="src/pages/StudentLoginPage.tsx">Username</Label>
                    <Input
                      id="username"
                      type="text"
                      value={loginData.username}
                      onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                      placeholder="Enter your username" data-id="os3nva3mv" data-path="src/pages/StudentLoginPage.tsx" />

                  </div>
                  <div data-id="qp61ofd0d" data-path="src/pages/StudentLoginPage.tsx">
                    <Label htmlFor="password" data-id="c2cgd4m63" data-path="src/pages/StudentLoginPage.tsx">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      placeholder="Enter your password" data-id="4c8ikgebw" data-path="src/pages/StudentLoginPage.tsx" />

                  </div>
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" data-id="3sj71dvbj" data-path="src/pages/StudentLoginPage.tsx">
                    Login as Student
                  </Button>
                </form>
              </TabsContent>
              
              <TabsContent value="register" data-id="r84k176qr" data-path="src/pages/StudentLoginPage.tsx">
                <form onSubmit={handleRegister} className="space-y-4" data-id="ye0nheu4v" data-path="src/pages/StudentLoginPage.tsx">
                  <div className="grid grid-cols-2 gap-4" data-id="2p1hoernh" data-path="src/pages/StudentLoginPage.tsx">
                    <div data-id="wzrxte1nm" data-path="src/pages/StudentLoginPage.tsx">
                      <Label htmlFor="name" data-id="k1drrbjyg" data-path="src/pages/StudentLoginPage.tsx">Full Name</Label>
                      <Input
                        id="name"
                        value={registerData.name}
                        onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                        placeholder="Your full name" data-id="xp94k0h2c" data-path="src/pages/StudentLoginPage.tsx" />

                    </div>
                    <div data-id="7wbzvz6fj" data-path="src/pages/StudentLoginPage.tsx">
                      <Label htmlFor="prn" data-id="fl5zm8f7s" data-path="src/pages/StudentLoginPage.tsx">PRN</Label>
                      <Input
                        id="prn"
                        value={registerData.prn}
                        onChange={(e) => setRegisterData({ ...registerData, prn: e.target.value })}
                        placeholder="Your PRN" data-id="8sgag66eh" data-path="src/pages/StudentLoginPage.tsx" />

                    </div>
                  </div>
                  
                  <div data-id="98eopclc9" data-path="src/pages/StudentLoginPage.tsx">
                    <Label htmlFor="email" data-id="7u38e8f91" data-path="src/pages/StudentLoginPage.tsx">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={registerData.email}
                      onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                      placeholder="your.email@college.edu" data-id="h0pe7y0p0" data-path="src/pages/StudentLoginPage.tsx" />

                  </div>
                  
                  <div className="grid grid-cols-2 gap-4" data-id="zj9la1sbh" data-path="src/pages/StudentLoginPage.tsx">
                    <div data-id="2uxxdynci" data-path="src/pages/StudentLoginPage.tsx">
                      <Label htmlFor="department" data-id="pa7b52kc0" data-path="src/pages/StudentLoginPage.tsx">Department</Label>
                      <Select value={registerData.department} onValueChange={(value) => setRegisterData({ ...registerData, department: value })} data-id="o4v5us8t2" data-path="src/pages/StudentLoginPage.tsx">
                        <SelectTrigger data-id="gqkyaqlip" data-path="src/pages/StudentLoginPage.tsx">
                          <SelectValue placeholder="Select department" data-id="dj0qfss5j" data-path="src/pages/StudentLoginPage.tsx" />
                        </SelectTrigger>
                        <SelectContent data-id="xmslg2e8u" data-path="src/pages/StudentLoginPage.tsx">
                          {departments.map((dept) =>
                          <SelectItem key={dept} value={dept} data-id="xhpowgrop" data-path="src/pages/StudentLoginPage.tsx">{dept}</SelectItem>
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                    <div data-id="geagc3keo" data-path="src/pages/StudentLoginPage.tsx">
                      <Label htmlFor="year" data-id="883jxw8dk" data-path="src/pages/StudentLoginPage.tsx">Year</Label>
                      <Select value={registerData.year} onValueChange={(value) => setRegisterData({ ...registerData, year: value })} data-id="7xpfbfkjw" data-path="src/pages/StudentLoginPage.tsx">
                        <SelectTrigger data-id="5rey0nhj6" data-path="src/pages/StudentLoginPage.tsx">
                          <SelectValue placeholder="Select year" data-id="w7ktdov3o" data-path="src/pages/StudentLoginPage.tsx" />
                        </SelectTrigger>
                        <SelectContent data-id="ud9h2o370" data-path="src/pages/StudentLoginPage.tsx">
                          {years.map((year) =>
                          <SelectItem key={year} value={year} data-id="z1yx7ssse" data-path="src/pages/StudentLoginPage.tsx">{year}</SelectItem>
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4" data-id="5kroh5sr5" data-path="src/pages/StudentLoginPage.tsx">
                    <div data-id="b38phunfu" data-path="src/pages/StudentLoginPage.tsx">
                      <Label htmlFor="reg-username" data-id="eaehiyln5" data-path="src/pages/StudentLoginPage.tsx">Username</Label>
                      <Input
                        id="reg-username"
                        value={registerData.username}
                        onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
                        placeholder="Choose username" data-id="buk8f0jom" data-path="src/pages/StudentLoginPage.tsx" />

                    </div>
                    <div data-id="ymhqe15gk" data-path="src/pages/StudentLoginPage.tsx">
                      <Label htmlFor="reg-password" data-id="gcgbq5ne2" data-path="src/pages/StudentLoginPage.tsx">Password</Label>
                      <Input
                        id="reg-password"
                        type="password"
                        value={registerData.password}
                        onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                        placeholder="Create password" data-id="1brcx5nbk" data-path="src/pages/StudentLoginPage.tsx" />

                    </div>
                  </div>
                  
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" data-id="93tffexu5" data-path="src/pages/StudentLoginPage.tsx">
                    Register as Student
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>);

}