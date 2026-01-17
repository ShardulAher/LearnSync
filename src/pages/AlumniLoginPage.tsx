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
import { GraduationCap, Users, Briefcase, ArrowLeft } from 'lucide-react';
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


export default function AlumniLoginPage() {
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
      name: 'Dr. Jane Smith',
      prn: 'ALM001',
      email: loginData.username + '@company.com',
      department: 'Computer Engineering',
      username: loginData.username,
      role: 'alumni'
    };

    login(mockUser);
    toast({
      title: "Login Successful",
      description: `Welcome to CollegeHUB, ${mockUser.name}!`
    });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    const requiredFields = Object.entries(registerData).every(([key, value]) =>
    key === 'year' || value !== ''
    );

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
      role: 'alumni',
      year: undefined
    };

    login(newUser);
    toast({
      title: "Registration Successful",
      description: `Welcome to CollegeHUB, ${newUser.name}!`
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" data-id="9142u1xuo" data-path="src/pages/AlumniLoginPage.tsx">
      <div className="w-full max-w-2xl" data-id="qspui5sdz" data-path="src/pages/AlumniLoginPage.tsx">
        {/* Header */}
        <div className="text-center mb-8" data-id="u9ac2oel6" data-path="src/pages/AlumniLoginPage.tsx">
          <div className="flex items-center justify-center gap-3 mb-4" data-id="dxc1f8bba" data-path="src/pages/AlumniLoginPage.tsx">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center" data-id="ory1sa829" data-path="src/pages/AlumniLoginPage.tsx">
              <GraduationCap className="w-6 h-6 text-white" data-id="64wlhxds2" data-path="src/pages/AlumniLoginPage.tsx" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent" data-id="q116bbafb" data-path="src/pages/AlumniLoginPage.tsx">
              CollegeHUB
            </h1>
          </div>
          <h2 className="text-2xl font-bold text-purple-600 mb-2" data-id="luj9wpxqz" data-path="src/pages/AlumniLoginPage.tsx">Alumni Portal</h2>
          <p className="text-lg text-gray-600 mb-6" data-id="bvbqq6bmo" data-path="src/pages/AlumniLoginPage.tsx">Connect with Alumni Network</p>
          
          <div className="flex justify-center gap-4 mb-6" data-id="0ibx5kxnn" data-path="src/pages/AlumniLoginPage.tsx">
            <Badge variant="outline" className="px-4 py-2" data-id="46ig9leoc" data-path="src/pages/AlumniLoginPage.tsx">
              <Users className="w-4 h-4 mr-2" data-id="s7l5ois3q" data-path="src/pages/AlumniLoginPage.tsx" />
              Alumni Network
            </Badge>
            <Badge variant="outline" className="px-4 py-2" data-id="yy89tqdzr" data-path="src/pages/AlumniLoginPage.tsx">
              <Briefcase className="w-4 h-4 mr-2" data-id="6dd7am2cc" data-path="src/pages/AlumniLoginPage.tsx" />
              Mentorship
            </Badge>
          </div>

          <div className="flex justify-center mb-6" data-id="3ca768cw3" data-path="src/pages/AlumniLoginPage.tsx">
            <Link to="/student-login" className="text-blue-600 hover:text-blue-700 flex items-center gap-2 text-sm" data-id="03m7byk7j" data-path="src/pages/AlumniLoginPage.tsx">
              <ArrowLeft className="w-4 h-4" data-id="ybiyzdggt" data-path="src/pages/AlumniLoginPage.tsx" /> Looking for Student Portal?
            </Link>
          </div>
        </div>

        <Card className="shadow-xl" data-id="z72xc93w3" data-path="src/pages/AlumniLoginPage.tsx">
          <CardHeader className="text-center" data-id="s18ke008m" data-path="src/pages/AlumniLoginPage.tsx">
            <CardTitle className="text-2xl text-purple-600" data-id="pvwzpnlty" data-path="src/pages/AlumniLoginPage.tsx">Alumni Access</CardTitle>
            <CardDescription data-id="l4m0sg02o" data-path="src/pages/AlumniLoginPage.tsx">Login or register to access the alumni network</CardDescription>
          </CardHeader>
          <CardContent data-id="6cszuqkie" data-path="src/pages/AlumniLoginPage.tsx">
            <Tabs value={activeTab} onValueChange={setActiveTab} data-id="d1mafq1v8" data-path="src/pages/AlumniLoginPage.tsx">
              <TabsList className="grid w-full grid-cols-2" data-id="f3vqttgk0" data-path="src/pages/AlumniLoginPage.tsx">
                <TabsTrigger value="login" data-id="6vz3n7174" data-path="src/pages/AlumniLoginPage.tsx">Login</TabsTrigger>
                <TabsTrigger value="register" data-id="xjqox29y5" data-path="src/pages/AlumniLoginPage.tsx">Register</TabsTrigger>
              </TabsList>
              
              <TabsContent value="login" data-id="xv4t2twkj" data-path="src/pages/AlumniLoginPage.tsx">
                <form onSubmit={handleLogin} className="space-y-4" data-id="305b39rxk" data-path="src/pages/AlumniLoginPage.tsx">
                  <div data-id="rwsp62mnq" data-path="src/pages/AlumniLoginPage.tsx">
                    <Label htmlFor="username" data-id="vu576uoub" data-path="src/pages/AlumniLoginPage.tsx">Username</Label>
                    <Input
                      id="username"
                      type="text"
                      value={loginData.username}
                      onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                      placeholder="Enter your username" data-id="44t4d2m09" data-path="src/pages/AlumniLoginPage.tsx" />

                  </div>
                  <div data-id="a0o6qxqlc" data-path="src/pages/AlumniLoginPage.tsx">
                    <Label htmlFor="password" data-id="g1ehu57wj" data-path="src/pages/AlumniLoginPage.tsx">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      placeholder="Enter your password" data-id="jm8gvfik0" data-path="src/pages/AlumniLoginPage.tsx" />

                  </div>
                  <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700" data-id="4ak1p81yi" data-path="src/pages/AlumniLoginPage.tsx">
                    Login as Alumni
                  </Button>
                </form>
              </TabsContent>
              
              <TabsContent value="register" data-id="ub3g4ye4l" data-path="src/pages/AlumniLoginPage.tsx">
                <form onSubmit={handleRegister} className="space-y-4" data-id="dy0g4zvh1" data-path="src/pages/AlumniLoginPage.tsx">
                  <div className="grid grid-cols-2 gap-4" data-id="sdxb2pc8j" data-path="src/pages/AlumniLoginPage.tsx">
                    <div data-id="8twhswtzh" data-path="src/pages/AlumniLoginPage.tsx">
                      <Label htmlFor="name" data-id="wylm3z7ka" data-path="src/pages/AlumniLoginPage.tsx">Full Name</Label>
                      <Input
                        id="name"
                        value={registerData.name}
                        onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                        placeholder="Your full name" data-id="hfda6h87m" data-path="src/pages/AlumniLoginPage.tsx" />

                    </div>
                    <div data-id="hxk5f2zi4" data-path="src/pages/AlumniLoginPage.tsx">
                      <Label htmlFor="prn" data-id="r69ci59w9" data-path="src/pages/AlumniLoginPage.tsx">Alumni ID</Label>
                      <Input
                        id="prn"
                        value={registerData.prn}
                        onChange={(e) => setRegisterData({ ...registerData, prn: e.target.value })}
                        placeholder="Your alumni ID" data-id="93y05xh2y" data-path="src/pages/AlumniLoginPage.tsx" />

                    </div>
                  </div>
                  
                  <div data-id="7m75jps71" data-path="src/pages/AlumniLoginPage.tsx">
                    <Label htmlFor="email" data-id="ckll7qlyv" data-path="src/pages/AlumniLoginPage.tsx">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={registerData.email}
                      onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                      placeholder="your.email@company.com" data-id="hyj8gy75o" data-path="src/pages/AlumniLoginPage.tsx" />

                  </div>
                  
                  <div data-id="0tq8hdo2q" data-path="src/pages/AlumniLoginPage.tsx">
                    <Label htmlFor="department" data-id="hcnbnzm50" data-path="src/pages/AlumniLoginPage.tsx">Department (Graduated From)</Label>
                    <Select value={registerData.department} onValueChange={(value) => setRegisterData({ ...registerData, department: value })} data-id="ay7qvivaj" data-path="src/pages/AlumniLoginPage.tsx">
                      <SelectTrigger data-id="or9zidw4j" data-path="src/pages/AlumniLoginPage.tsx">
                        <SelectValue placeholder="Select department" data-id="0240313z7" data-path="src/pages/AlumniLoginPage.tsx" />
                      </SelectTrigger>
                      <SelectContent data-id="hn32vs4qt" data-path="src/pages/AlumniLoginPage.tsx">
                        {departments.map((dept) =>
                        <SelectItem key={dept} value={dept} data-id="uh4vudldo" data-path="src/pages/AlumniLoginPage.tsx">{dept}</SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4" data-id="zhuz5kv0b" data-path="src/pages/AlumniLoginPage.tsx">
                    <div data-id="s7qapg2s4" data-path="src/pages/AlumniLoginPage.tsx">
                      <Label htmlFor="reg-username" data-id="usoq6nzx3" data-path="src/pages/AlumniLoginPage.tsx">Username</Label>
                      <Input
                        id="reg-username"
                        value={registerData.username}
                        onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
                        placeholder="Choose username" data-id="5d1c0bbnc" data-path="src/pages/AlumniLoginPage.tsx" />

                    </div>
                    <div data-id="7ihwcmvke" data-path="src/pages/AlumniLoginPage.tsx">
                      <Label htmlFor="reg-password" data-id="2c0eek576" data-path="src/pages/AlumniLoginPage.tsx">Password</Label>
                      <Input
                        id="reg-password"
                        type="password"
                        value={registerData.password}
                        onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                        placeholder="Create password" data-id="n3j2rst4m" data-path="src/pages/AlumniLoginPage.tsx" />

                    </div>
                  </div>
                  
                  <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700" data-id="o2418u401" data-path="src/pages/AlumniLoginPage.tsx">
                    Register as Alumni
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>);

}