"""Build the two-page website resume with Python, Inter, and ReportLab."""
import os
from pathlib import Path
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit

fonts = Path(os.environ.get("INTER_FONTS", Path(__file__).resolve().parent / "fonts"))
for key, font in [("R","Inter_400Regular.ttf"),("B","Inter_700Bold.ttf")]:
    pdfmetrics.registerFont(TTFont(key, str(fonts / font)))
W,H = A4
L, R = 42, W-42
doc = canvas.Canvas(str(Path(__file__).resolve().parents[1] / "Perraju-Magapu-Resume.pdf"), pagesize=A4, pageCompression=1)
doc.setTitle("Perraju Magapu | Principal Software Architect")
doc.setAuthor("Perraju Magapu")
doc.setSubject("Software architecture, AI for software engineering and enterprise AI agents")
ink, muted, blue, body, rule = "#101b31","#506079","#2055e9","#263751","#d6dfeb"

def width(t,size,weight):
    return pdfmetrics.stringWidth(t,weight,size)
def text(x,y,t,size=10.3,weight="R",color=body,right=False,url=None):
    w = width(t,size,weight)
    x = x-w if right else x
    assert x+w<=R+1, (t, x+w)
    doc.setFont(weight,size)
    doc.setFillColor(HexColor(color))
    doc.drawString(x,H-y,t)
    if url:
        doc.linkURL(url, (x,H-y-2,x+w,H-y+size), relative=0, thickness=0)
def bar(y):
    doc.setStrokeColor(HexColor(rule))
    doc.setLineWidth(.65)
    doc.line(L,H-y,R,H-y)
def page(number):
    global recent
    recent = number == 1
    text(L,57,"Perraju Magapu",26,"B",ink)
    text(L+width("Perraju Magapu",26,"B")+1,57,".",26,"B",blue)
    text(L,79,"Principal Software Architect",13,"B",blue)
    text(R,46,"Bengaluru, India",10,"R",muted,True)
    text(R,62,"Perraju.M@outlook.com",10,"R",body,True,"mailto:Perraju.M@outlook.com")
    text(R,78,"linkedin.com/in/perrajumagapu",10,"R",blue,True,"https://www.linkedin.com/in/perrajumagapu/")
    bar(96)
    bar(H-48)
    text(L,H-30,"Perraju Magapu",9,"B",muted)
    text(R,H-30,f"{number}  /  2",9,"R",muted,True)
def heading(y,title):
    doc.setFillColor(HexColor(blue))
    doc.rect(L,H-y+3.4,13,2.5,stroke=0,fill=1)
    text(L+20,y,title,14.3,"B",ink)
    return y+24
def para(y,s,x=L,size=10.5,lead=15.1):
    for ln in simpleSplit(s,"R",size,R-x):
        text(x,y,ln,size)
        y+=lead
    return y
def job(y,name,title,time,points):
    text(L,y,name,12.3,"B",ink)
    text(R,y,time,9.6,"R",muted,True)
    y+=17 if recent else 16
    text(L,y,title,10.4,"B",blue)
    y+=20 if recent else 18
    for msg in points:
        doc.setFillColor(HexColor(blue))
        doc.circle(L+3,H-y+3.7,1.6,fill=1,stroke=0)
        y=para(y,msg,L+13,10.75,15.7)+4 if recent else para(y,msg,L+13,10.5,14.7)+3.5
    return y+(15 if recent else 11)

page(1)
y=para(122, "Software architect with 25+ years in engineering and over a decade leading architecture projects. I’m seeking a role applying AI to software engineering or extending enterprise platforms with AI agents.",size=11.3,lead=16.6)
y=heading(y+16, "Recent experience")
y=job(y,"Consulting and professional development","Career break","Jun 2025 - Oct 2026",[
    "Advised an education technology startup. Completed the Deep Learning Specialization and Building AI Agents and Agentic Workflows on Coursera, and a graduate course in public policy at Takshashila."
])
y=job(y,"Bazaarvoice","Principal Architect","Apr 2020 - May 2025",[
    "Oversaw design and development of four systems as part of the early engineering team in India. Led the incremental modernization of notification and privacy services.",
    "Established company-wide API, authentication and event standards. Helped introduce design reviews and a formal process for evaluating new technology.",
    "Championed the adoption of GitHub Copilot across the engineering organization.",
    "Conducted 100+ technical interviews and helped hire 15+ senior engineers."
])
y=job(y,"[24]7.ai","Senior Principal Member of Technical Staff","Jul 2017 - Feb 2020",[
    "Designed and delivered an integration blueprint for asynchronous messaging channels such as Facebook on the company’s chat platform.",
    "Established an enterprise-wide process for selecting open-source libraries. Reviewed designs as a member of the Senior Tech Council.",
    "Led evaluations of HashiCorp Vault for secrets management and Tableau for business intelligence."
])
y=job(y,"Affinity Answers","Software Architect","Jan 2014 - Jun 2017",[
    "Built a workflow system in Scala and Spark and an analytics platform on Amazon Redshift.",
    "Led development of BrandBuilder, the company’s flagship product, using Angular, Bootstrap and Flight. Helped move infrastructure from self-hosted servers to AWS."
])
print("First page end", round(y-28))
doc.showPage()
page(2)
y=heading(128,"Earlier engineering roles")
y=job(y,"Microsoft","Senior Software Development Engineer","Aug 2010 - Nov 2013",[
    "Helped conceive Bing Ads Intelligence 8.0 at a hack day, then led three engineers in designing, developing and shipping it to advertisers.",
    "Built tools to show Bing Ads customers where to adjust bids or try new keywords."
])
y=job(y,"Yahoo","Principal Engineer","Jun 2007 - Aug 2010",[
    "Joined the founding search advertising engineering team in Bengaluru, transferred the codebase from Sunnyvale and helped lead the first release from India.",
    "Built applications to cut the number of ads and keywords sent for manual review."
])
y=job(y,"Oracle","Senior Software Engineer","Dec 2003 - Jun 2007",[
    "Worked on shared memory and file system code in Oracle Database for HP-UX, Solaris and Linux."
])
y=job(y,"Virtusa","Senior Software Engineer","Jan 2002 - Nov 2003",[
    "Ported EMC EDM storage software written in C and C++ from Solaris to Linux."
])
y=job(y,"Sun Microsystems","Member of Technical Staff","Mar 2000 - Nov 2001",[
    "Fixed defects in the network and cache file systems of the Solaris operating system."
])
y=heading(y+8,"Education")
for school,degree,period in [("IIT Bombay","M.Tech. in Computer Science and Engineering","1998 - 2000"),("Andhra University","B.Tech. in Computer Science and Engineering","1994 - 1998")]:
    text(L,y,school,11,"B",ink)
    text(R,y,period,9.6,"R",muted,True)
    text(L,y+15,degree,10.4)
    y+=39
y=heading(y+7,"Recognition")
for name,year in [("Third prize, Ideon business plan competition at [24]7.ai","2018"),("Finalist, Microsoft India Innovation Awards","2012"),("Selected for the Yahoo Emerging Leaders Program","2008"),("All India Rank 90, GATE","1998")]:
    text(L,y,name,10.35)
    text(R,y,year,9.6,"R",muted,True)
    y+=17
print("Second page end",round(y-17))
doc.showPage()
doc.save()
