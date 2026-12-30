#!/usr/bin/env node

// src/cli/skill-entry.ts
import { readFileSync, writeFileSync } from "node:fs";

// src/data/typo-corpus.json
var typo_corpus_default = { meta: { source: "GitHub Typo Corpus v1.0.0", paper: "Hagiwara & Mita (LREC 2020)", sourceUrl: "https://github-typo-corpus.s3.amazonaws.com/data/github-typo-corpus.v1.0.0.jsonl.gz", archiveUrl: "https://web.archive.org/web/20260217103607id_/https://github-typo-corpus.s3.amazonaws.com/data/github-typo-corpus.v1.0.0.jsonl.gz", totalCommitsScanned: 203270, englishTypoEditsScanned: 198757, extractedWordPairs: 124406, singleEditPairs: 112814, uniqueTargetWords: 3e3, totalConfusionEntries: 9356, measuredFirstLetterRate: 0.0398, measuredQwertyAdjacentSubRate: 0.3452, minPairCount: 2, generatedBy: "scripts/build-corpus.py" }, operationWeights: { substitution: 0.189, omission: 0.4349, transposition: 0.1663, insertion: 0.2098 }, words: { aaaa: [["aaa", 5]], abandoned: [["abandonded", 6], ["abandonned", 4], ["abadoned", 2]], abilities: [["abilites", 5]], ability: [["abilty", 8], ["hability", 2]], abort: [["abord", 3], ["abourt", 2]], about: [["abou", 5], ["abount", 4], ["bout", 3], ["abut", 3], ["out", 3]], above: [["adove", 3], ["baove", 2], ["abov", 2], ["obove", 2]], absence: [["absense", 37], ["abscense", 4], ["absent", 2]], absolute: [["aboslute", 7], ["absoulute", 6], ["absolut", 6], ["absoulte", 5], ["abolute", 4]], absolutely: [["absolutly", 5]], abstract: [["abstact", 8], ["abtract", 4], ["absract", 3], ["abstrac", 2], ["abstrace", 2]], abstractions: [["abstactions", 5]], accept: [["aceept", 6], ["accpet", 3], ["acceot", 2], ["acccept", 2]], acceptable: [["acceptible", 14], ["accepatable", 4], ["accaptable", 2]], accepts: [["excepts", 8], ["accpets", 6], ["acceps", 4]], access: [["acess", 45], ["acccess", 14], ["accuess", 4], ["acecss", 3], ["accces", 3]], accessed: [["accesed", 7], ["acessed", 5], ["accesesed", 2], ["acccessed", 2]], accessibility: [["accesibility", 11], ["accessiblity", 8], ["accessability", 3], ["accesability", 3], ["accessibilty", 2]], accessible: [["accessable", 35], ["accesible", 23], ["accessbile", 3], ["accessiable", 3], ["accessibile", 3]], accessing: [["accesing", 5], ["acessing", 4], ["acccessing", 2], ["accessig", 2], ["aaccessing", 2]], accessor: [["acessor", 9], ["accesor", 2]], accessors: [["acessors", 8], ["accesors", 3], ["acccessors", 2]], accidentally: [["accidently", 27], ["accidentially", 15], ["accidentaly", 8], ["accidentilly", 2]], accommodate: [["accomodate", 131], ["accomadate", 2], ["accomidate", 2]], accommodating: [["accomodating", 9], ["accommadating", 2]], accommodation: [["accomodation", 14]], accomplish: [["acomplish", 7], ["accomplis", 2], ["acommplish", 2]], according: [["accroding", 51], ["acording", 10], ["accordingly", 4], ["accoring", 4], ["accorting", 4]], accordingly: [["accodingly", 3], ["acordingly", 2]], account: [["acount", 18], ["accout", 8], ["accountm", 5], ["acccount", 4], ["accoutn", 4]], accumulate: [["accumualte", 3], ["acccumulate", 2]], accumulated: [["accumululated", 4], ["accumlated", 3]], accuracy: [["accurracy", 4], ["accurancy", 2], ["accuaracy", 2]], achieve: [["acheive", 39], ["achive", 21], ["archieve", 4], ["schieve", 3], ["acieve", 2]], achieved: [["acheived", 16], ["achived", 12], ["achiever", 2]], acknowledge: [["acknowldge", 5], ["aknowledge", 3], ["acknoledge", 2], ["acknoweledge", 2]], acknowledgements: [["acknowledgments", 5], ["acknoledgements", 2]], acknowledgment: [["acknowledgement", 9], ["acknowldgment", 3]], acquire: [["aquire", 34], ["acquare", 2]], acquired: [["aquired", 12], ["aqcuired", 3]], acquiring: [["aquiring", 5]], acquisition: [["acquistion", 9]], across: [["accross", 104], ["accorss", 4], ["accros", 3], ["accoross", 2], ["acroos", 2]], action: [["actiont", 5], ["actioon", 3], ["acction", 3], ["actio", 2], ["saction", 2]], activate: [["active", 6], ["ativate", 2]], activation: [["activtion", 5], ["actication", 3]], active: [["acitve", 7], ["activate", 2], ["ative", 2], ["acive", 2], ["actve", 2]], activities: [["activites", 7], ["actitivies", 6], ["activitites", 4], ["activies", 3]], activity: [["activty", 7], ["activitiy", 5], ["acitvity", 4], ["actiivty", 2], ["acivity", 2]], actual: [["actuall", 31], ["acutal", 14], ["actually", 6], ["atual", 3], ["actualy", 3]], actually: [["acutally", 10], ["actualy", 9], ["actaully", 7], ["acually", 6], ["actuall", 6]], acyclic: [["acylic", 3], ["accyclic", 2]], adapter: [["adapater", 8], ["adpater", 3], ["adatper", 3], ["adaptor", 2], ["adaper", 2]], adapters: [["adaptes", 2], ["adaptors", 2], ["adpaters", 2]], add: [["adde", 3], ["dd", 3], ["at", 3]], added: [["addded", 6], ["addes", 4], ["addee", 2], ["adeed", 2]], adding: [["addding", 8]], addition: [["additon", 10], ["addtion", 10], ["adition", 5], ["addion", 4], ["addtition", 4]], additional: [["aditional", 63], ["addtional", 44], ["additonal", 39], ["addition", 18], ["additionnal", 9]], additionally: [["additionaly", 45], ["additionnaly", 12], ["aditionally", 9], ["additonally", 7], ["additionnally", 4]], address: [["adress", 61], ["addess", 8], ["adddress", 8], ["adresse", 4], ["ddress", 3]], addressable: [["addressible", 10]], addresses: [["adresses", 50], ["addreses", 7], ["addresss", 2], ["addressses", 2]], addressing: [["adressing", 3], ["addresing", 2]], addrman: [["adddrman", 39]], adds: [["addes", 5], ["adss", 2]], adjacent: [["adjecent", 11], ["adiacent", 5]], adjust: [["ajust", 7], ["adust", 4], ["adjus", 2], ["ajdust", 2]], adjustments: [["adjustements", 6]], admin: [["adnin", 10], ["amin", 7], ["adming", 6], ["amdin", 5], ["admit", 3]], administration: [["adminstration", 4], ["admininistration", 2]], administrator: [["adminstrator", 16], ["adminitrator", 3], ["administator", 2], ["administractor", 2]], administrators: [["adminstrators", 8], ["admnistrators", 2]], advanced: [["advanved", 4], ["avanced", 3], ["adavanced", 3], ["advnaced", 3], ["advnced", 2]], advertised: [["advertized", 3], ["advertsed", 2]], advised: [["adviced", 12]], affect: [["effect", 55]], affected: [["effected", 6]], affects: [["effects", 6]], after: [["afer", 9], ["adter", 6], ["ater", 4], ["afte", 3], ["arter", 3]], afterwards: [["afterwords", 7], ["aferwards", 2]], again: [["agian", 6], ["againg", 3], ["agaiin", 2]], against: [["agains", 47], ["agaist", 16], ["againt", 8], ["again", 8], ["againts", 5]], agent: [["agnet", 6], ["sagent", 3]], aggregate: [["aggregrate", 21], ["agregate", 2], ["aggreate", 2], ["aggreagte", 2]], aggregated: [["agregated", 4], ["aggreated", 3], ["aggregrated", 2], ["aggrigated", 2]], aggregation: [["aggreation", 3], ["agregation", 2]], aggressive: [["agressive", 18], ["aggresive", 2]], agreement: [["aggreement", 3], ["agrement", 3]], ahead: [["head", 25], ["anead", 4]], akkaprotobuf: [["akkaprofobuf", 6]], algorithm: [["algorith", 15], ["algoritm", 7], ["algorythm", 7], ["alogrithm", 5], ["algortihm", 4]], algorithms: [["algorithims", 4], ["aglorithms", 2], ["alogorithms", 2]], alias: [["aslias", 5], ["aliase", 3]], aliases: [["alises", 5], ["alaises", 2], ["aliaises", 2]], aligned: [["alligned", 5], ["alined", 2], ["aligend", 2]], alignment: [["aligment", 7], ["alignement", 4], ["alingment", 3], ["alignemnt", 3], ["aligntment", 2]], all: [["al", 23], ["are", 10], ["any", 8], ["ll", 5], ["alll", 4]], allocated: [["allcated", 4], ["sallocated", 2]], allocation: [["allocaiton", 8], ["alloction", 2], ["alllocation", 2]], allotted: [["alloted", 6], ["alotted", 3]], allow: [["alow", 6], ["all", 4], ["also", 3], ["allowe", 2], ["alllow", 2]], allowed: [["allowd", 10], ["alllowed", 2], ["alloed", 2]], allows: [["alows", 7], ["allwos", 3], ["allos", 2], ["allowes", 2], ["allowsu", 2]], along: [["allong", 4], ["alone", 2]], alongside: [["alonside", 4], ["alognside", 3]], alpha: [["alph", 5], ["apha", 5], ["aplha", 4], ["alhpa", 4], ["alpah", 2]], already: [["allready", 23], ["alredy", 22], ["alread", 15], ["alreayd", 7], ["aleady", 6]], also: [["alse", 14], ["aslo", 13], ["als", 12], ["aso", 12], ["alos", 9]], alt: [["atl", 3], ["slt", 2]], alternate: [["altenate", 6], ["altnate", 4]], alternative: [["alternation", 6], ["alterntive", 4], ["alterantive", 4], ["aternative", 3], ["alernative", 3]], alternatively: [["alternately", 53], ["alternativly", 17], ["alternativelly", 10], ["alternatvely", 3], ["alterantively", 2]], although: [["althoguh", 13], ["altough", 7], ["althought", 5], ["althouth", 4], ["althrough", 2]], altogether: [["alltogether", 9]], always: [["alwyas", 20], ["alwasy", 15], ["allways", 11], ["alwaus", 6], ["aways", 4]], amazon: [["anmazon", 5], ["amzon", 4]], ambiguous: [["ambigous", 8], ["ambigious", 7], ["ambiguious", 4]], amend: [["ammend", 5]], amended: [["ammended", 49]], amending: [["ammending", 5]], among: [["amount", 2], ["amoung", 2], ["amongst", 2]], amount: [["ammount", 20], ["amout", 18], ["mount", 13], ["amound", 6], ["about", 5]], amout: [["about", 11]], analogous: [["analagous", 31], ["analgous", 3]], analysis: [["anaylsis", 21], ["analyis", 6], ["analysys", 4], ["analsyis", 3], ["analaysis", 2]], analytics: [["analitics", 4], ["anayltics", 4], ["analaytics", 3], ["analtyics", 3], ["anlaytics", 2]], analyze: [["analize", 12], ["analyse", 5], ["analyize", 3]], analyzed: [["analized", 8], ["analysed", 7], ["anlayzed", 4]], analyzer: [["analyser", 9], ["analzyer", 3], ["analizer", 3], ["anaylzer", 2]], analyzing: [["analyziing", 2], ["analysing", 2], ["analyizing", 2]], anchoredentries: [["anchoredetries", 5]], and: [["nad", 31], ["amd", 28], ["adn", 26], ["ans", 22], ["ad", 16]], android: [["andorid", 15], ["andriod", 7], ["adroid", 6], ["andoid", 6], ["aindroid", 4]], angular: [["angualr", 4], ["agular", 4], ["anuglar", 3], ["engular", 2], ["anglular", 2]], annotated: [["anootated", 4], ["annoted", 3], ["annoated", 2], ["annocated", 2]], annotation: [["anotation", 9], ["annotaion", 7], ["annoation", 4], ["annotatio", 3], ["annotion", 3]], annotations: [["annoations", 6], ["anotations", 4], ["annontations", 4], ["annotaions", 3], ["annotions", 2]], announce: [["annouce", 6], ["anounce", 2]], announcement: [["announcment", 3], ["anouncement", 2], ["annoucement", 2], ["annoucements", 2]], anonymity: [["anonimity", 7]], anonymous: [["anonymouse", 7], ["annonymous", 6], ["anomymous", 3], ["annoymous", 3], ["anoymous", 3]], another: [["anothe", 5], ["anther", 4], ["other", 3], ["anthoer", 2]], answer: [["anwser", 7], ["anser", 3], ["anwer", 2], ["aswer", 2]], ant: [["any", 4], ["and", 2]], any: [["an", 37], ["and", 31], ["ant", 11], ["eny", 5], ["amy", 4]], anything: [["anyting", 5], ["anythign", 4], ["anthing", 3], ["anithing", 2], ["anyhting", 2]], apache: [["apahe", 3], ["apche", 3], ["aoache", 2], ["appache", 2]], apart: [["appart", 12]], api: [["ap", 4], ["apu", 3], ["aw", 3], ["apoi", 2]], apiversion: [["apiverion", 5]], app: [["appl", 6], ["aap", 6], ["ap", 4], ["api", 2], ["all", 2]], apparent: [["apparant", 8], ["aparrent", 2]], apparently: [["apparantly", 5], ["appearantly", 2]], appconfig: [["appconfg", 5]], appear: [["apear", 6], ["apper", 2]], appearance: [["apperance", 11], ["appearence", 10], ["appereance", 3]], appears: [["apperas", 3], ["apears", 2], ["apepars", 2]], append: [["apend", 5], ["appent", 2], ["apoend", 2], ["applend", 2]], appended: [["appened", 5], ["appeneded", 4], ["appendend", 2]], appid: [["appiid", 6]], application: [["applicaiton", 79], ["applicaition", 21], ["appliation", 19], ["applicatoin", 15], ["aplication", 12]], applications: [["appications", 9], ["applciations", 8], ["aplications", 7], ["applicaitons", 5], ["appliactions", 2]], applied: [["aplied", 9], ["appied", 8], ["applies", 5], ["apllied", 2], ["applyed", 2]], applies: [["applys", 6], ["apples", 3], ["apllies", 2], ["applied", 2], ["pplies", 2]], applying: [["appling", 9], ["appying", 8], ["appyling", 4], ["appliying", 2]], appreciate: [["appriciate", 3], ["appricate", 3]], approach: [["appraoch", 5], ["approch", 3], ["aproach", 3], ["apprach", 3], ["approache", 2]], appropriate: [["appropiate", 56], ["approprite", 16], ["approriate", 13], ["apropriate", 8], ["appropirate", 7]], appropriately: [["approriately", 4], ["apropriately", 4], ["appropriatelly", 4], ["appropiately", 3]], approve: [["aprove", 5]], approximate: [["aproximate", 4], ["approxiamte", 2]], approximately: [["aproximately", 4], ["approxtimately", 3], ["appromximately", 2]], aptomiobject: [["aptomioject", 6]], arbitrarily: [["abitrarily", 3], ["arbitrarly", 3], ["arbitrily", 2]], arbitrary: [["arbitary", 38], ["aribtrary", 18], ["abitrary", 14], ["arbtrary", 12], ["arbatrary", 9]], architectural: [["architectual", 6], ["achitectural", 2]], architecture: [["architechture", 10], ["archtecture", 6], ["archicture", 6], ["achitecture", 4], ["architeture", 3]], architectures: [["arcitectures", 3], ["architecures", 2]], archive: [["arhive", 5], ["achive", 3], ["archvie", 2], ["archve", 2], ["archiv", 2]], are: [["ar", 13], ["as", 10], ["and", 10], ["be", 10], ["ard", 8]], area: [["are", 9], ["aria", 2]], argument: [["arugment", 31], ["arguement", 20], ["argumrnt", 11], ["argment", 10], ["argmuent", 6]], arguments: [["arguements", 33], ["arugments", 26], ["agruments", 14], ["argments", 10], ["argumnets", 7]], arithmetic: [["arithemtic", 6], ["arthmetic", 4], ["arithmethic", 4], ["arithmatic", 4], ["aritmetic", 3]], around: [["arround", 12], ["aroung", 5], ["aroud", 3], ["arond", 3], ["arounf", 2]], array: [["arry", 18], ["aray", 9], ["arrray", 7], ["arrary", 5], ["arary", 3]], arrow: [["arror", 5], ["arro", 2]], article: [["atricle", 4], ["artical", 2], ["ariticle", 2], ["artiale", 2]], articles: [["arcicles", 2], ["articals", 2], ["artilces", 2]], artifact: [["artefact", 4], ["arifact", 4], ["aritfact", 3], ["artfact", 2], ["artifac", 2]], artifacts: [["artefacts", 26], ["aritfacts", 13], ["artifiacts", 2], ["artifacs", 2]], artificial: [["artifical", 5]], artificially: [["artifically", 3], ["articially", 2]], ask: [["as", 6]], assemble: [["assembly", 3], ["assmeble", 2], ["assamble", 2]], assembler: [["assember", 5], ["assmelber", 2]], assemblies: [["assemlies", 10]], assembly: [["assmebly", 3], ["assemly", 3]], assert: [["asert", 6], ["asser", 2], ["asset", 2]], assessment: [["assesment", 7]], asset: [["asser", 7], ["assert", 2]], assets: [["assests", 11], ["asses", 4], ["assest", 3]], assign: [["assing", 11], ["asign", 4], ["assgin", 3]], assignable: [["assignanle", 6]], assigned: [["asigned", 14], ["assigened", 4], ["assinged", 3], ["assgined", 3], ["assigend", 3]], assignment: [["assignement", 20], ["assigment", 10], ["assingment", 5], ["assignemnt", 4], ["asignment", 2]], assignments: [["assigments", 9], ["assignements", 8]], assistance: [["assistence", 6], ["asssitance", 4]], assistant: [["assistent", 5], ["assitant", 3], ["assisant", 2]], assisting: [["assiting", 5]], associate: [["associaste", 4], ["assocate", 2], ["assocaite", 2]], associated: [["assocated", 13], ["assocaited", 10], ["asociated", 8], ["assoicated", 7], ["assosiated", 7]], association: [["assocation", 7], ["associaton", 2], ["assosciation", 2]], associations: [["assocations", 6], ["associaitons", 2], ["assoications", 2], ["associoations", 2], ["asssociations", 2]], associative: [["assocative", 4], ["assosiative", 2]], assume: [["asume", 6]], assumed: [["asumed", 9], ["assummed", 3], ["assuemd", 2]], assumes: [["asumes", 3], ["assumed", 2], ["assums", 2]], assumption: [["asumption", 5]], asymmetric: [["asymetric", 7], ["assymetric", 5]], asymmetrical: [["assymetrical", 3], ["asymetrical", 2]], async: [["aysnc", 3], ["asnyc", 3], ["aync", 3], ["asyn", 2]], asynchronous: [["asyncronous", 28], ["asychronous", 14], ["asynchrounous", 10], ["aynchronous", 8], ["asynchonous", 5]], asynchronously: [["asyncronously", 41], ["asynchonously", 9], ["asychronously", 8], ["asynchoronously", 5], ["asynchrnously", 4]], atlas: [["altas", 3], ["atlast", 3]], attach: [["attache", 7], ["attatch", 6], ["attack", 5], ["attacth", 3], ["attacht", 3]], attached: [["attacked", 48], ["attachde", 2]], attachment: [["attachement", 8], ["attacment", 3], ["attachemnt", 2], ["attchment", 2], ["atstachment", 2]], attachments: [["atachments", 7], ["attachements", 4], ["attatchments", 4], ["attachemnts", 2]], attempt: [["attemp", 6], ["atempt", 5], ["attepmt", 2]], attempted: [["attemped", 5], ["attemtped", 2]], attempting: [["attempeting", 5], ["attmepting", 3], ["attemping", 3], ["attemting", 2]], attempts: [["attemps", 25], ["attepts", 10], ["attmpts", 8], ["attemmps", 8], ["atttempts", 4]], attestations: [["attestiations", 5]], attribute: [["attibute", 16], ["atribute", 13], ["attirbute", 8], ["attribue", 6], ["attribtue", 5]], attributes: [["atributes", 17], ["attribtues", 11], ["attibutes", 10], ["atrributes", 6], ["attiributes", 6]], augmented: [["agumented", 9]], august: [["agust", 4], ["augest", 2]], auth: [["auht", 4], ["authn", 4]], authenticatable: [["authenticable", 4], ["autheticatable", 3]], authenticate: [["autheticate", 4], ["autenticate", 3], ["authentivate", 3], ["authetnicate", 2], ["auhtenticate", 2]], authenticated: [["authetnicated", 4], ["authenticaed", 3], ["autenticated", 2], ["authenitacted", 2], ["authenticted", 2]], authentication: [["authentification", 23], ["authenication", 16], ["authetication", 10], ["autentication", 9], ["authenticaiton", 9]], authenticator: [["autenticator", 8]], author: [["auther", 4], ["authot", 2]], authoremail: [["authroremail", 5]], authorisation: [["authorization", 4], ["authorithation", 3]], authoritative: [["authorative", 9], ["authritaitve", 2]], authorities: [["authorites", 7]], authorization: [["autorization", 8], ["authoriation", 5], ["authroization", 4], ["authorisation", 4], ["authoriztion", 3]], authorized: [["authorised", 7], ["autorized", 4], ["authoized", 4]], auto: [["aut", 7], ["uto", 2]], autocomplete: [["autocoplete", 5]], autogenerated: [["autoogenerated", 7]], automatic: [["automatica", 3], ["autmatic", 2], ["automatc", 2]], automatically: [["automaticaly", 21], ["automaticly", 19], ["automtically", 12], ["automaticlly", 9], ["autmatically", 9]], auxiliary: [["auxiliar", 14], ["auxilliary", 14], ["auxilary", 10], ["auxillary", 5]], availability: [["availablity", 22], ["availibility", 17], ["availabilty", 7], ["availablility", 5], ["availabity", 4]], available: [["availabe", 101], ["avaiable", 80], ["availble", 71], ["avaliable", 63], ["avilable", 61]], avatar: [["avartar", 5], ["avator", 2], ["avitar", 2]], average: [["avarege", 8], ["avarage", 7]], avoid: [["aviod", 3], ["void", 2], ["avoind", 2]], awaiting: [["awating", 5]], awkward: [["akward", 4], ["awkard", 3]], axes: [["axises", 4], ["axis", 4]], axis: [["asis", 6], ["ayis", 2], ["asix", 2], ["axes", 2], ["xaxis", 2]], azure: [["asure", 4], ["pazure", 3], ["azuer", 2]], backed: [["bacekd", 3], ["backend", 2]], backend: [["bakend", 5], ["backened", 3], ["backedn", 2]], background: [["backgroud", 11], ["backgound", 7], ["backround", 3], ["backgorund", 3], ["bakground", 2]], backprop: [["backporp", 8]], backward: [["bacward", 8], ["backword", 5], ["bakward", 2]], balancer: [["blancer", 4], ["blanacer", 3], ["balacner", 2], ["balanacer", 2], ["balanver", 2]], bandwidth: [["bandwith", 17]], bar: [["baar", 3], ["bor", 2]], base: [["bas", 12], ["baes", 3], ["bsae", 2], ["bae", 2]], based: [["bases", 11], ["absed", 7], ["basedn", 2], ["basd", 2], ["baed", 2]], bash: [["sh", 4], ["bas", 2], ["bassh", 2]], basic: [["baisc", 7]], basically: [["bascially", 10], ["basicly", 3], ["basicallly", 2], ["basicaly", 2]], basis: [["basiso", 7], ["bases", 2], ["basics", 2]], batch: [["bath", 3], ["catch", 3], ["bactch", 2], ["btach", 2], ["betch", 2]], batchd: [["batched", 8]], batches: [["bathes", 5]], beautiful: [["beatiful", 8], ["beautyful", 3], ["beutiful", 2]], because: [["becuase", 115], ["becasue", 47], ["beacuse", 20], ["becase", 20], ["becaues", 15]], been: [["be", 16], ["bee", 9], ["being", 6], ["benn", 6], ["need", 5]], before: [["befor", 17], ["beforre", 3], ["befroe", 2], ["befre", 2], ["bevor", 2]], beforeenter: [["beforenter", 10]], begin: [["being", 14], ["begn", 4], ["beging", 2]], beginning: [["begining", 77], ["beggining", 17], ["beginnig", 4], ["beginnign", 2], ["beginnging", 2]], begins: [["beings", 7]], behalf: [["beahlf", 5]], behaves: [["baheaves", 2], ["bahves", 2], ["behavies", 2]], behavior: [["behaviour", 69], ["beahvior", 24], ["behvior", 11], ["bahavior", 7], ["behvaior", 6]], behaviour: [["behavior", 27], ["behavour", 9], ["behoviour", 5], ["behavioud", 3], ["behaviuor", 3]], behind: [["behing", 6], ["nehind", 4], ["behdind", 2], ["begind", 2]], being: [["beeing", 67], ["begin", 6], ["bing", 4], ["bring", 4], ["beign", 3]], believe: [["belive", 3], ["beleive", 3]], belong: [["below", 8]], below: [["bellow", 141], ["blow", 12], ["belyw", 6], ["beloew", 3], ["belo", 2]], benchmark: [["benckmark", 4], ["benchark", 3], ["benchmakr", 2], ["benchamrk", 2], ["benchamark", 2]], benchmarks: [["becnhmarks", 3], ["bencmharks", 3]], beneficial: [["benificial", 5], ["benefitial", 3]], benefit: [["benifit", 8]], benefited: [["benefitted", 15]], benefiting: [["benefitting", 5]], benefits: [["benfits", 7], ["beneftis", 3], ["beenfits", 3], ["benifits", 2]], between: [["betweeen", 45], ["betwen", 21], ["betweem", 12], ["bewteen", 10], ["betwee", 7]], beyond: [["beyong", 9], ["byond", 2]], binary: [["bianry", 5], ["binrary", 4], ["binar", 4], ["bindary", 3], ["binray", 3]], binding: [["biding", 6]], bindings: [["bindinds", 6], ["bingings", 3], ["bindins", 2], ["bindigs", 2]], bit: [["but", 6], ["bi", 3], ["it", 2], ["big", 2]], bitcoin: [["bitcon", 97]], bitpay: [["bipay", 5]], bits: [["bytes", 5], ["buts", 3], ["btis", 2]], bittorrent: [["bittorent", 49]], block: [["blokc", 12], ["bock", 10], ["bloc", 8], ["black", 5], ["clock", 2]], blockchain: [["blockhain", 4], ["blochchain", 3], ["blockcahin", 2], ["bclockhain", 2]], blocks: [["blacks", 4], ["blocs", 4], ["blocksp", 2]], blueprint: [["bleuprint", 3], ["bluepring", 2]], body: [["bdoy", 3], ["bdy", 2], ["bodyr", 2]], boilerplate: [["boilerplte", 2], ["boilerplat", 2], ["boilerplace", 2], ["boileplate", 2]], bookmarksrpc: [["boomarksrpc", 5]], boolean: [["booleamn", 47], ["boolan", 8], ["booelan", 7], ["booleam", 6], ["boolen", 5]], bootstrap: [["boostrap", 139], ["bootsrap", 6], ["botstrap", 5], ["bootstra", 3], ["booststrap", 3]], bootstrapped: [["boostrapped", 18], ["bootstraped", 5]], bootstrapper: [["boostrapper", 12]], bootstrapping: [["bootstraping", 7], ["boostrapping", 7], ["boostraping", 3]], border: [["boarder", 38]], both: [["bot", 6], ["noth", 2], ["bothe", 2], ["bboth", 2]], bottom: [["botom", 11], ["bottome", 3], ["borrom", 2], ["bototm", 2]], boundaries: [["boudaries", 6], ["bounardies", 6]], boundary: [["boundry", 14], ["bounary", 7], ["bounday", 3], ["bondary", 3]], bounding: [["bouding", 8]], braces: [["brances", 5], ["brackes", 2]], brackets: [["brakets", 3], ["braces", 2], ["brakcets", 2]], branch: [["brach", 7], ["banch", 4], ["brnach", 3], ["brnnch", 2], ["bracnh", 2]], branches: [["branchs", 15], ["brances", 6]], brazil: [["brasil", 9]], breaking: [["braking", 8], ["breakng", 3], ["breadking", 2]], brew: [["brwe", 3], ["bre", 2]], bridge: [["brige", 6], ["brdge", 2], ["brdige", 2]], brief: [["breif", 19], ["bried", 4]], brienneoftarth: [["breienneoftarth", 6]], broadcast: [["brodacast", 4], ["brodcast", 4], ["broadcase", 3], ["boardcast", 3]], browse: [["browser", 7], ["brose", 3]], browser: [["brower", 35], ["broswer", 17], ["browswer", 9], ["borwser", 8], ["brwoser", 5]], browsers: [["browers", 18], ["broswers", 3]], bucket: [["bucker", 3], ["backet", 3]], buffered: [["bufferred", 5]], buffers: [["buffes", 3], ["buufers", 2]], bug: [["big", 4], ["but", 3], ["buf", 2]], bugfix: [["bugifx", 7], ["bugfox", 2]], build: [["buid", 34], ["built", 29], ["bulid", 20], ["buld", 16], ["buidl", 8]], builder: [["builer", 4], ["bulider", 2]], building: [["bulding", 24], ["builing", 9], ["buliding", 7], ["buiding", 5], ["buildling", 5]], builds: [["buils", 5], ["buildas", 3], ["builts", 2]], built: [["build", 217], ["buit", 8], ["bulit", 4], ["bult", 3]], builtin: [["buitin", 3], ["bultin", 2], ["buildtin", 2], ["buitlin", 2], ["buildin", 2]], bulgaria: [["bulgaia", 12]], bundle: [["budle", 2], ["bunle", 2], ["bndle", 2]], bundled: [["budled", 20], ["bundeled", 4], ["bunlded", 2]], bundler: [["bunlder", 2], ["bunder", 2], ["bundle", 2]], bundles: [["bunldes", 17]], burdening: [["burdoning", 6], ["burduning", 2]], business: [["buisness", 4], ["busness", 3], ["bussiness", 3], ["buisiness", 2]], but: [["bu", 12], ["by", 10], ["be", 8], ["bur", 6], ["bug", 4]], button: [["buton", 6], ["buttom", 4], ["butotn", 3], ["butto", 3], ["buttong", 2]], cache: [["chache", 8], ["cahe", 5], ["cahce", 5], ["cach", 5], ["cash", 2]], cacheable: [["cachable", 6]], cached: [["chached", 3], ["uncached", 2], ["cashed", 2]], caching: [["cacheing", 10], ["chaching", 2]], calculate: [["caculate", 39], ["calcualte", 6], ["caclulate", 5], ["calulate", 4], ["calcuate", 4]], calculated: [["calulated", 8], ["caluclated", 5], ["caculated", 4]], calculates: [["calcualtes", 4], ["caculates", 4], ["calcuates", 3], ["calulates", 3], ["calculated", 2]], calculating: [["calulating", 5], ["caculating", 2]], calculation: [["caclulation", 3], ["calculcation", 3], ["caculation", 3], ["calcualtion", 3], ["calcuration", 2]], calculator: [["calcutor", 14], ["calcultor", 3], ["caculator", 3]], calendar: [["calender", 17], ["calander", 2]], call: [["all", 6], ["cal", 6], ["cann", 4], ["callt", 3]], callback: [["calback", 10], ["callack", 6], ["callbac", 3], ["callbak", 2], ["aallback", 2]], called: [["caled", 6], ["callled", 3], ["calles", 3], ["valled", 2], ["caleld", 2]], callee: [["calle", 3], ["calleee", 2]], calling: [["caling", 6], ["calliong", 2], ["callilng", 2]], calls: [["calles", 5], ["cals", 3]], camelcase: [["camcelcase", 5], ["cammelcase", 2]], can: [["an", 41], ["cann", 13], ["cant", 10], ["cam", 10], ["cna", 9]], cancel: [["cacnel", 6], ["cannel", 4], ["cancle", 4], ["concel", 2]], canceled: [["cancelled", 19], ["cancled", 5], ["canceld", 2]], cancellation: [["cancelation", 14]], candidate: [["cabdidate", 9], ["canidate", 4], ["candiate", 3], ["candicate", 2]], cannot: [["cannnot", 10], ["cannont", 7], ["canot", 4], ["connot", 4], ["cnnot", 3]], canonical: [["cannonical", 16], ["canoncial", 2], ["cononical", 2]], canonicalization: [["cannonicalization", 6]], capabilities: [["capabilites", 31], ["capabilties", 10], ["capabilitites", 4], ["capablities", 3], ["capabailities", 3]], capability: [["capabilty", 4], ["capabililty", 3], ["capabiliity", 2], ["capabilitiy", 2]], capital: [["captial", 5]], capitalize: [["captialize", 2], ["capitalise", 2], ["capizalize", 2]], capitalized: [["captialized", 3], ["capitalised", 2]], capitalizefirst: [["capilatizefirst", 5]], capture: [["caputre", 5], ["catpure", 3], ["caputure", 3], ["capure", 2]], careful: [["carefull", 16]], carriage: [["carraige", 5]], case: [["cast", 5], ["casse", 3], ["caes", 3]], cases: [["caes", 3], ["casses", 3], ["causes", 3]], cast: [["case", 6]], catalog: [["catelog", 5], ["catlog", 4]], catch: [["cache", 6]], category: [["cateogry", 4], ["cathegory", 4], ["categeory", 2], ["catetory", 2], ["categorie", 2]], cause: [["case", 12], ["caues", 3], ["casue", 2], ["causa", 2]], caused: [["casued", 3], ["cased", 3], ["causes", 2]], cdb: [["cbd", 8]], celsius: [["celcius", 14]], cert: [["cacert", 3], ["crt", 2]], certain: [["certian", 10], ["ceratin", 2], ["ceratain", 2], ["certaing", 2]], certificate: [["certficate", 16], ["certifcate", 7], ["certicate", 6], ["cetificate", 5], ["cerificate", 5]], certificates: [["cerficates", 9], ["certifactes", 4], ["ceritificates", 3], ["certificated", 2], ["certiicates", 2]], chaining: [["chaning", 4], ["chaing", 2]], challenge: [["challange", 10], ["challence", 2]], chance: [["change", 34]], chances: [["changes", 6]], change: [["chnage", 12], ["chage", 12], ["chance", 8], ["chang", 4], ["cahnge", 3]], changeable: [["changable", 5]], changed: [["changes", 18], ["chnaged", 7], ["chaged", 4], ["chaned", 3], ["cahnged", 2]], changelog: [["changlog", 10], ["changfelog", 2]], changes: [["changed", 21], ["changges", 14], ["chnages", 5], ["changhes", 4], ["chagnes", 3]], changing: [["changeing", 9], ["chaning", 6], ["chaging", 3], ["chaing", 2], ["chagning", 2]], channel: [["chanel", 16], ["chennel", 3], ["channek", 2], ["channgel", 2]], channels: [["channles", 3], ["channeles", 2], ["chanels", 2], ["channnels", 2], ["channesl", 2]], chapter: [["chatper", 5], ["chaper", 2], ["chpater", 2]], character: [["charactor", 13], ["charater", 12], ["charcter", 10], ["chararacter", 9], ["caracter", 8]], characteristics: [["caracteristics", 5], ["characterstics", 3], ["charactersitics", 3]], characters: [["charachters", 9], ["charaters", 9], ["charactors", 7], ["caracters", 4], ["characteres", 3]], chart: [["cahrt", 6]], chartsadvanced: [["chartadvanced", 5]], cheat: [["cheet", 6]], check: [["chcek", 13], ["heck", 9], ["chech", 9], ["chekc", 8], ["cehck", 6]], checkbox: [["chekbox", 6], ["checkox", 4], ["checbox", 4], ["chackbox", 4], ["chekcbox", 2]], checking: [["cheking", 5], ["checkin", 4], ["checkign", 3]], checkinvariant: [["checkinvarient", 6]], checkmark: [["chekmark", 4], ["checkmarl", 2]], checkout: [["chekout", 3], ["cehckout", 2]], checkpoint: [["checkpoing", 3], ["checpoint", 3]], checks: [["checkes", 13], ["cheks", 2]], child: [["chlid", 9], ["childen", 2]], children: [["cildren", 9], ["chidren", 7], ["chilren", 4], ["childen", 4], ["chldren", 2]], chocolatey: [["chocolaty", 4], ["chocoltey", 2], ["chocolately", 2]], choice: [["choise", 9], ["chooice", 2]], choices: [["choises", 5], ["chocies", 3]], choose: [["chose", 83]], chooses: [["choses", 5], ["chose", 2]], choosing: [["chosing", 64]], chosen: [["choosen", 43], ["chose", 4], ["chosed", 3], ["choosed", 3]], chrome: [["chrom", 5], ["chome", 3], ["chroma", 2]], chromelessoptions: [["chromlessoptions", 6]], chunk: [["chunck", 18], ["chuck", 3], ["chucnk", 2]], chunked: [["chuncked", 5]], chunks: [["chucks", 5], ["chuncks", 5], ["chunkcs", 2]], circle: [["cirlce", 5], ["circleci", 2], ["circe", 2]], circuit: [["circut", 3], ["cictuit", 2], ["curcuit", 2]], circumstances: [["cicrumstances", 4], ["circunstances", 2], ["cirumstances", 2]], class: [["classe", 21], ["calss", 12], ["lass", 5], ["cls", 3], ["clsas", 3]], classes: [["classses", 18], ["clases", 17], ["calsses", 3], ["classs", 3], ["classed", 3]], classic: [["class", 4], ["clasic", 3]], classification: [["classifcation", 5], ["classificaion", 3]], classifier: [["classifer", 8], ["classififer", 2]], classifiers: [["classifers", 5]], clean: [["clear", 2], ["cleal", 2], ["clena", 2]], click: [["clikc", 3], ["cick", 2], ["lick", 2], ["clike", 2], ["cliick", 2]], clicked: [["cliked", 2], ["clickd", 2], ["cliccked", 2]], clicking: [["clickig", 10], ["clikcing", 2], ["licking", 2], ["cliking", 2]], client: [["cient", 15], ["clinet", 13], ["clien", 13], ["cleint", 7], ["clent", 6]], clientid: [["cliendid", 3], ["clienid", 2]], clone: [["clonde", 3], ["colne", 2], ["clonse", 2]], close: [["clsoe", 3], ["cloase", 2]], closed: [["closeed", 8], ["clsoed", 2]], closure: [["closre", 3], ["clusure", 2]], closures: [["clousures", 5]], cloud: [["could", 5], ["clooud", 2], ["cloude", 2], ["clous", 2], ["clout", 2]], cluster: [["cluser", 16], ["clutser", 6], ["clusterm", 5], ["custer", 4], ["clsuter", 4]], clusterrbacconfig: [["clusterrbaconfig", 9]], clusters: [["clustes", 5], ["clustuers", 2]], cmasternodeping: [["cmastenrodeping", 6]], coalesce: [["coallesce", 6]], code: [["codee", 3], ["doe", 3], ["cde", 3], ["core", 2], ["coe", 2]], codes: [["cods", 8]], coding: [["conding", 3], ["codding", 2]], coefficient: [["coeficient", 3], ["coeffecient", 2]], coefficients: [["coeffiecients", 3], ["coeffients", 2], ["coefficents", 2], ["coeficients", 2]], coffee: [["coffe", 14]], coffeescript: [["coffescript", 7], ["cofeescript", 2]], collaborative: [["colloborative", 4], ["collborative", 2]], collapse: [["coollapse", 8], ["collapes", 4], ["collaspe", 2], ["copllapse", 2]], collected: [["colected", 3], ["collceted", 2], ["collecged", 2]], collection: [["colelction", 15], ["colletion", 13], ["colleciton", 9], ["colllection", 7], ["colection", 6]], collector: [["collecter", 4], ["colletor", 3], ["colelctor", 3], ["colector", 2]], collision: [["collission", 5], ["collison", 4]], collocation: [["colocation", 15]], color: [["collor", 5], ["colour", 2], ["olor", 2]], column: [["colum", 13], ["coloumn", 3], ["colume", 2], ["icolumn", 2], ["columm", 2]], columns: [["colums", 30], ["columsn", 6], ["coulmns", 3], ["columms", 2], ["columnsa", 2]], com: [["io", 2], ["comn", 2], ["con", 2]], combination: [["combnation", 59], ["combintion", 14], ["combinaison", 2]], combining: [["combinding", 4], ["combing", 3], ["combinging", 2], ["combinining", 2]], come: [["came", 4], ["com", 3]], comfortable: [["confortable", 5]], coming: [["comming", 33]], comma: [["coma", 9], ["comman", 4], ["camma", 2]], command: [["comand", 37], ["commmand", 26], ["commnad", 21], ["comamnd", 18], ["commnand", 7]], commands: [["comands", 13], ["commmands", 10], ["comamnds", 9], ["commads", 7], ["commans", 4]], comment: [["coment", 7], ["uncomment", 4], ["commment", 2], ["commnet", 2]], comments: [["commments", 3], ["commnents", 3], ["commensts", 2], ["coments", 2], ["commends", 2]], commerce: [["commmerce", 10]], commercial: [["commerical", 29], ["comercial", 4]], commercially: [["commercialy", 9], ["commerically", 2]], commission: [["commision", 5]], commit: [["commmit", 14], ["commot", 5], ["comit", 3], ["ccmmit", 2]], commitment: [["committment", 8]], commitments: [["committments", 9]], commits: [["commmits", 6]], committed: [["commited", 73], ["comitted", 13]], committee: [["comittee", 4], ["commitee", 3]], committeeemail: [["comitteeemail", 5]], committer: [["commiter", 16], ["comitter", 8]], committers: [["comitters", 6], ["commiters", 5]], committing: [["commiting", 70], ["comitting", 9]], common: [["commom", 9], ["commont", 8], ["commen", 4], ["comman", 4], ["commong", 3]], commonschunkplugin: [["commonschunksplugin", 6]], communicate: [["comunicate", 3], ["commnicate", 2], ["communite", 2]], communication: [["comunication", 16], ["communcation", 10], ["communciation", 4], ["commuication", 4], ["communiation", 3]], community: [["comunity", 9], ["commlunity", 4], ["communit", 3], ["commnity", 3], ["commmunity", 2]], compare: [["comapre", 3], ["compate", 2]], comparison: [["comparision", 69], ["comparsion", 10], ["comparion", 7], ["comparaison", 5], ["comprison", 2]], compatibilities: [["compatilibities", 3], ["compatibilites", 3]], compatibility: [["compatability", 217], ["compatiblity", 60], ["compability", 32], ["compatibilty", 31], ["compatibily", 10]], compatible: [["compatiable", 22], ["compatable", 16], ["compatibile", 13], ["compatble", 7], ["compatibel", 4]], compensate: [["compansate", 8]], compilation: [["compliation", 26], ["compilaton", 4], ["compilaiton", 4], ["compiliation", 2], ["complation", 2]], compile: [["complile", 9], ["complie", 8], ["compiler", 6], ["comple", 2], ["copile", 2]], compiled: [["complied", 12], ["compliled", 5], ["compiler", 5]], compiler: [["compile", 5], ["compliler", 5], ["compilter", 3], ["comiler", 3], ["compmiler", 2]], compiling: [["compliling", 10], ["compling", 2], ["compilling", 2]], complete: [["compete", 6], ["compelte", 4], ["conplete", 2], ["complet", 2], ["comlete", 2]], completed: [["complted", 3], ["compelted", 2], ["cimpleted", 2]], completely: [["completly", 29], ["completey", 6], ["complete", 5], ["completeley", 4], ["compltely", 4]], completion: [["complation", 4], ["cpompletion", 2], ["compeltion", 2], ["competion", 2], ["complention", 2]], complex: [["complext", 6], ["copmlex", 2], ["compex", 2]], complexity: [["complecxity", 6], ["complecity", 2]], compliant: [["complient", 7], ["compilant", 6], ["complaint", 4], ["compiliant", 3]], component: [["componet", 18], ["comonent", 13], ["compnent", 12], ["componnet", 12], ["comopnent", 8]], componentb: [["compononentb", 7]], components: [["componets", 28], ["componts", 14], ["componenets", 13], ["compnents", 9], ["conponents", 5]], componentwillunmount: [["componentwillunount", 4], ["componentwillunmout", 2], ["componentwillunmountg", 2]], compose: [["copmose", 12], ["compse", 3]], compound: [["compund", 5], ["compount", 3]], compromised: [["compromized", 4], ["compromosed", 4]], computation: [["compuatation", 4], ["commputation", 3], ["compuation", 2], ["comptuation", 2]], compute: [["comptue", 7], ["comput", 3], ["copmute", 2], ["comute", 2], ["compupute", 2]], computed: [["computes", 7], ["coumputed", 4], ["compouted", 3]], computer: [["compute", 4], ["comuter", 3]], computername: [["computename", 6]], computing: [["compiuting", 4], ["comuting", 2]], concatenate: [["concatinate", 8]], concatenated: [["contatenated", 5], ["concatinated", 4], ["concatonated", 3], ["concatened", 2]], concatenates: [["concatentates", 3], ["concatinates", 3]], concatenation: [["concatentation", 7], ["concatination", 2]], concept: [["concpet", 3], ["conecpt", 2]], concise: [["consice", 5], ["consise", 3]], concurrency: [["concurency", 16], ["conccurency", 2], ["concurrencty", 2]], concurrent: [["concurrrent", 3], ["concurent", 2]], concurrently: [["concurently", 5], ["coucurrently", 2], ["conccurently", 2]], condition: [["conditon", 48], ["condtion", 18], ["contition", 2], ["conditiont", 2]], conditional: [["condtional", 4], ["conditonal", 4], ["donditional", 3], ["condition", 2]], conditions: [["condtions", 4], ["conditons", 3], ["conitions", 3], ["conditios", 2], ["condititions", 2]], conf: [["cong", 3], ["cnf", 2]], confidence: [["onfidence", 4], ["confidece", 2]], config: [["congig", 7], ["conifg", 7], ["confog", 6], ["conf", 5], ["confg", 5]], configurable: [["configureable", 4], ["configurble", 4], ["configuable", 3], ["configrable", 2], ["configuraable", 2]], configuration: [["configuraiton", 32], ["configuation", 30], ["configration", 30], ["configuraton", 15], ["confiuration", 14]], configurations: [["configrations", 4], ["configutations", 3], ["confgurations", 2]], configure: [["configue", 13], ["confiugre", 9], ["onfigure", 9], ["configre", 7], ["configury", 4]], configured: [["configuered", 7], ["configures", 6], ["configred", 4], ["cofigured", 4], ["configued", 4]], confirm: [["conirm", 7], ["comfirm", 3], ["confrim", 3]], confirmation: [["conformation", 3], ["congirmation", 2]], conflict: [["conflit", 6], ["conflcit", 6]], conflicting: [["conflicuting", 4], ["conflicing", 2], ["confliting", 2]], conflictresolution: [["conflitresolution", 6]], conflicts: [["confilicts", 2], ["conflects", 2], ["conclicts", 2], ["comflicts", 2]], conforms: [["confirms", 5], ["comforms", 2]], congratulations: [["congradulations", 5], ["congraulations", 3], ["congratuations", 2]], conjunction: [["conjuction", 56], ["conjuntion", 6], ["conjection", 3], ["conjunciton", 2], ["congunction", 2]], connect: [["connnect", 8], ["conenct", 7], ["conect", 6], ["connet", 2], ["connec", 2]], connected: [["conneted", 2], ["conntected", 2], ["contected", 2]], connecting: [["conecting", 4], ["connection", 3]], connection: [["conection", 19], ["connnection", 14], ["conneciton", 12], ["conenction", 9], ["connetion", 8]], connections: [["conections", 13], ["connexions", 9], ["connnections", 4], ["conenctions", 3], ["conncetions", 3]], connectivity: [["conectivity", 9], ["connectivty", 7], ["connectivy", 3]], connector: [["connecter", 4], ["conector", 2]], conscious: [["concious", 5]], consecutive: [["consequtive", 8], ["concecutive", 4], ["conseutive", 3], ["consequitive", 2]], consensus: [["concensus", 5]], consequences: [["consequenses", 10]], conservatively: [["conversatively", 2], ["conservativly", 2], ["conservitively", 2]], consider: [["concider", 5], ["conside", 2]], considered: [["considerd", 6], ["conisdered", 2]], consistency: [["consitency", 6], ["consistancy", 4], ["consistiency", 4], ["consistentcy", 3], ["consisntency", 3]], consistent: [["consitent", 11], ["consistant", 11], ["cosistent", 5], ["consostent", 3], ["constistent", 2]], consistently: [["constistently", 4], ["consistenly", 4], ["consistantly", 2]], consisting: [["consiting", 7], ["consisiting", 4]], consists: [["consistes", 4], ["consits", 3]], console: [["consoel", 4], ["consle", 3], ["consol", 3], ["conole", 3], ["conosle", 3]], const: [["cosnt", 3], ["onst", 2]], constant: [["contant", 13], ["constante", 3], ["constan", 2]], constants: [["contants", 11], ["costants", 2], ["contstants", 2], ["constans", 2]], constituent: [["consituent", 3], ["constituant", 2]], constitutes: [["constitues", 5]], constrain: [["contrain", 6], ["constain", 3], ["constraint", 2]], constrained: [["contrained", 8], ["constrainted", 5], ["constained", 2]], constraint: [["contraint", 26], ["constrain", 12], ["constaint", 4], ["contstraint", 3], ["cosntraint", 3]], constraints: [["contraints", 27], ["constrains", 12], ["constaints", 7], ["constrants", 5], ["constriants", 4]], construct: [["contruct", 21], ["contstruct", 5], ["consruct", 3], ["constract", 2], ["cnstruct", 2]], constructed: [["contructed", 11], ["constucted", 2], ["constructred", 2]], constructing: [["construting", 5], ["contructing", 3], ["construction", 2]], construction: [["contruction", 4], ["construciton", 2]], constructor: [["contructor", 49], ["constuctor", 15], ["contsructor", 12], ["contstructor", 11], ["construtor", 11]], constructors: [["contructors", 6], ["construtors", 3], ["constuctors", 2]], constructs: [["constrcuts", 4], ["contructs", 4], ["constucts", 3], ["construcs", 2], ["consturcts", 2]], consult: [["cnosult", 3], ["consule", 2]], consumed: [["consumend", 7], ["consumned", 3]], consumer: [["comsumer", 18], ["consuemr", 6], ["conumer", 3], ["consuer", 2]], consumers: [["comsumers", 3], ["copnsumers", 2], ["consummers", 2], ["conumsers", 2]], consumption: [["comsumption", 3], ["consuption", 2]], contain: [["conatin", 8], ["containt", 7], ["contian", 2], ["containg", 2], ["containe", 2]], contained: [["containted", 3], ["contianed", 2], ["contined", 2]], container: [["contianer", 36], ["contaner", 21], ["conatiner", 16], ["contaienr", 15], ["containter", 13]], containers: [["contaienrs", 6], ["contianers", 6], ["contaniners", 4], ["continers", 3], ["conatiners", 3]], containing: [["containg", 34], ["contaning", 10], ["contianing", 6], ["contining", 5], ["conaining", 5]], contains: [["containes", 32], ["contians", 16], ["containts", 13], ["contins", 8], ["constains", 8]], content: [["conent", 13], ["contnet", 5], ["conten", 3], ["cotent", 3], ["contebt", 2]], contents: [["contens", 5], ["contensts", 2], ["contnets", 2], ["contentes", 2], ["contetns", 2]], context: [["contex", 16], ["content", 7], ["conext", 6], ["cotext", 4], ["connect", 2]], contiguous: [["continguous", 5], ["contiguos", 5], ["contigous", 3]], continuation: [["continutation", 9], ["contination", 5], ["kontinuation", 2]], continue: [["contine", 4], ["continu", 2]], continuous: [["continous", 84], ["continious", 15], ["continuos", 10], ["continuoous", 5], ["continues", 4]], continuously: [["continously", 46], ["continuesly", 13], ["continiously", 7], ["continuosly", 5]], contract: [["constract", 3], ["contact", 2]], contracts: [["conracts", 3], ["contrats", 2]], contrast: [["constrast", 10], ["contrase", 6], ["contast", 2], ["contract", 2]], contribute: [["contibute", 11], ["contribut", 3], ["cntribute", 2], ["constribute", 2], ["contribue", 2]], contributed: [["contribued", 3], ["constributed", 2]], contributing: [["contibuting", 12], ["conrtibuting", 6], ["contirbuting", 4], ["contrubuting", 4], ["conributing", 3]], contributions: [["contrbutions", 2], ["contribututions", 2], ["contrabutions", 2], ["constributions", 2], ["conributions", 2]], contributor: [["contributer", 15]], contributors: [["contributers", 35], ["contirbutors", 6], ["contibutors", 4], ["contriubtors", 3], ["contribuers", 2]], control: [["controll", 15], ["contol", 5], ["controle", 5], ["contorl", 4], ["contral", 3]], controlled: [["controled", 12], ["controller", 2]], controller: [["controler", 22], ["contoller", 10], ["conroller", 4], ["controlle", 4], ["constroller", 2]], controllers: [["controlers", 5], ["conrollers", 2]], controlling: [["controling", 12], ["cotrolling", 2]], controls: [["controlls", 16], ["conteols", 4], ["contorls", 2]], convenience: [["convinience", 35], ["convience", 21], ["convienience", 11], ["convienence", 6], ["conveience", 6]], convenient: [["convinient", 24], ["convient", 8], ["convienent", 7], ["conveninent", 6], ["convenience", 5]], conveniently: [["conviniently", 8]], convention: [["convetion", 8], ["convension", 3]], conventions: [["convensions", 8], ["convetions", 7], ["onventions", 6]], conversation: [["conversaion", 6], ["converstaion", 3]], conversely: [["conversly", 6]], conversion: [["convertion", 33], ["coversion", 4], ["converstion", 3]], conversions: [["convertions", 9]], convert: [["conver", 11], ["covert", 10], ["convery", 3], ["convet", 3], ["comvert", 3]], converted: [["convered", 6], ["convereted", 3], ["coverted", 3], ["conferted", 2], ["converterd", 2]], converter: [["convertor", 7], ["coverter", 6], ["converer", 4]], converters: [["coverters", 5]], convertible: [["convertable", 6]], convertiblefrombyte: [["convertablefrombyte", 6]], converting: [["convering", 6], ["coverting", 6]], converts: [["converst", 9], ["convers", 6], ["conversts", 3], ["coverts", 2]], convertuint: [["convertuin", 6]], convolution: [["convlution", 7], ["convolutional", 2]], convolutional: [["convolution", 8]], cookbook: [["cookbok", 3], ["coobook", 3]], coordinate: [["coodinate", 8], ["coordiante", 7], ["corrdinate", 3]], coordinates: [["coordiantes", 6], ["cooridnates", 4], ["cooridinates", 2], ["coordinatens", 2], ["cordinates", 2]], copied: [["copyed", 4], ["compied", 3], ["coppied", 2], ["coped", 2]], copies: [["copys", 5]], copy: [["copry", 7], ["cpy", 4], ["coyp", 3], ["cop", 2], ["coppy", 2]], cordova: [["corodva", 6], ["corodova", 5], ["corvoda", 2]], core: [["code", 2], ["care", 2], ["coe", 2]], correct: [["corrrect", 12], ["corect", 5], ["corret", 5], ["currect", 4], ["corrent", 3]], correctly: [["correcly", 8], ["correclty", 7], ["corrrectly", 7], ["corretly", 3], ["corectly", 2]], correctness: [["correcttness", 3], ["correcness", 2]], correspondence: [["correspondance", 6]], corresponding: [["coresponding", 26], ["correponding", 17], ["correspoding", 17], ["cooresponding", 17], ["corresponing", 9]], corresponds: [["corrosponds", 2], ["coresponds", 2], ["corresopnds", 2], ["correponds", 2]], corruption: [["curruption", 7]], could: [["coule", 16], ["coud", 4], ["colud", 3], ["coudl", 3], ["would", 2]], couldn: [["could", 3], ["couln", 2], ["coudn", 2]], count: [["county", 16], ["cont", 4], ["could", 2], ["coount", 2]], counter: [["couter", 5], ["coumter", 3]], country: [["contry", 5], ["county", 2], ["countr", 2]], counts: [["counst", 3], ["couns", 2], ["countns", 2]], course: [["coarse", 2], ["coruse", 2], ["couse", 2]], covariance: [["covaraiance", 3], ["covaraince", 3]], coverage: [["converage", 5], ["coverate", 5], ["covertage", 2], ["coverge", 2]], covered: [["coverd", 4], ["convered", 2]], covering: [["convering", 3], ["coving", 2]], covers: [["convers", 4], ["covres", 2]], crash: [["crach", 3], ["crush", 2]], crate: [["create", 5]], crawlerstopped: [["crawlerstoped", 8]], create: [["crate", 29], ["creat", 22], ["ceate", 9], ["craete", 7], ["crete", 7]], created: [["crated", 22], ["creates", 7], ["craeted", 6], ["creted", 4], ["createed", 2]], createimportant: [["createimporatant", 7]], createreducer: [["createreducr", 5]], creates: [["creats", 16], ["reates", 5], ["crates", 4], ["craetes", 4], ["created", 2]], creating: [["createing", 9], ["ceating", 4], ["creatign", 3], ["craeting", 2], ["creation", 2]], creation: [["creationg", 5], ["creatation", 2]], credentials: [["credentails", 16], ["crednetials", 11], ["crendentials", 4], ["credentals", 3], ["credientials", 2]], credits: [["credis", 4], ["credtis", 2]], criteria: [["critera", 6], ["critria", 2]], critical: [["citical", 6], ["crytical", 6], ["critial", 5], ["ciritical", 4], ["criticial", 3]], cross: [["corss", 7]], cryptic: [["crypric", 16]], crypto: [["cryto", 3], ["crpyto", 2]], cryptographic: [["cryptograhic", 5], ["crytographic", 2], ["cryptograrphic", 2], ["cryptograpic", 2]], css: [["scss", 4], ["ccs", 3]], cumulative: [["cummulative", 8], ["cumlative", 6], ["commulative", 2]], currency: [["curency", 4], ["curreny", 2], ["currenct", 2], ["currencey", 2]], current: [["curent", 19], ["currnet", 11], ["currrent", 9], ["curren", 9], ["currect", 8]], currently: [["current", 31], ["curently", 30], ["currenly", 18], ["currenlty", 8], ["currenty", 7]], cursor: [["custor", 3], ["cugrsor", 2]], custom: [["custome", 19], ["costum", 9], ["cutom", 6], ["cusom", 6], ["cutsom", 6]], customer: [["custumer", 2], ["custormer", 2], ["cusomer", 2], ["custome", 2]], customizable: [["customisable", 5], ["customizeable", 4], ["cusomizable", 2]], customize: [["customise", 13], ["costumize", 3]], customized: [["cutomized", 3], ["customzied", 2]], customizing: [["cusotmizing", 3], ["customising", 2]], cycle: [["cyle", 5], ["cylce", 2]], daemon: [["deamon", 49], ["daemo", 9], ["dameon", 2], ["daemone", 2]], daemonset: [["deamonset", 5]], darkcoin: [["drkcoin", 7]], darksend: [["darksed", 7]], darwin: [["dawrin", 3], ["darwine", 3], ["darin", 2]], dashboard: [["dashbaord", 17], ["dasboard", 9], ["dahboard", 2]], dashboards: [["dashbaords", 3], ["dashboads", 2]], data: [["date", 45], ["dat", 14], ["dara", 8], ["sata", 3], ["dtaa", 2]], database: [["databse", 51], ["datbase", 24], ["databsae", 12], ["datasabe", 8], ["databas", 8]], databases: [["databses", 6]], dataframes: [["daraframes", 9]], datascience: [["datasciece", 6]], dataset: [["datset", 7], ["dataet", 2], ["daataset", 2]], date: [["data", 36]], dateformatcalendar: [["dateformatcallendar", 5]], datepicker: [["datapicker", 3], ["datepikcer", 2]], datetime: [["atetime", 3], ["datatime", 3], ["datettime", 2]], deactivate: [["desactivate", 9], ["activate", 4], ["deativate", 2]], deactivated: [["desactivated", 13]], deactivatedemitted: [["dectivatedemitted", 10]], deal: [["deail", 3], ["detail", 2]], debian: [["debain", 9]], debug: [["deubg", 5], ["dbug", 5], ["dedup", 2], ["ebug", 2], ["debu", 2]], debugger: [["debuggeur", 3], ["debubgger", 2]], debugging: [["debuging", 18], ["debuggin", 5], ["deugging", 3], ["dubugging", 2]], decimal: [["decmial", 3], ["demical", 2], ["deciml", 2]], decimals: [["decmials", 4], ["demicimals", 2]], decision: [["decission", 5], ["decisison", 2]], decisions: [["descisions", 5]], declaration: [["decleration", 10], ["declartion", 7], ["delcaration", 5], ["declararion", 2], ["declaraton", 2]], declarative: [["declaritive", 3], ["declerative", 2], ["declrative", 2]], declare: [["delcare", 14], ["decalre", 9], ["decleare", 4], ["declarate", 2]], declared: [["delcared", 5], ["delared", 4], ["decalred", 3], ["decleared", 2]], declares: [["delcares", 12], ["decalres", 2]], decoder: [["deocder", 7]], decommission: [["decomission", 6], ["decommision", 2]], decommissioned: [["decomissioned", 6]], decomposition: [["decompostion", 5]], decrease: [["descrease", 5], ["decrese", 2]], decrement: [["decement", 2], ["decremet", 2], ["decremenet", 2]], default: [["defaut", 82], ["defualt", 79], ["defaul", 45], ["deafult", 36], ["defalut", 22]], defaultoverrides: [["defaultoverides", 6]], defaultprops: [["defautprops", 3], ["defualtprops", 2]], defaults: [["defualts", 10], ["defauts", 9], ["defauls", 6], ["deafults", 5], ["defaluts", 5]], deferred: [["defered", 8], ["deffered", 7], ["deferrred", 2], ["defferred", 2]], define: [["definte", 3], ["deinfe", 3], ["defaine", 2], ["defind", 2]], defined: [["definied", 9], ["definded", 7], ["defines", 7], ["defiend", 4], ["definted", 4]], defines: [["defined", 8], ["dfines", 3], ["definews", 2], ["defins", 2]], defining: [["definining", 11], ["defininng", 5], ["definding", 3], ["deifning", 2], ["definig", 2]], definitely: [["definitly", 15], ["definately", 12], ["definetly", 11], ["definetely", 4], ["definitley", 2]], definition: [["defintion", 87], ["definiton", 19], ["defition", 14], ["definion", 12], ["defination", 4]], definitions: [["defintions", 47], ["definitons", 8], ["definitinos", 3], ["difinitions", 2], ["defininations", 2]], degradation: [["degredation", 12]], degrees: [["degress", 11]], delegate: [["dalegate", 7], ["delagate", 7], ["degelate", 3], ["delebgate", 2]], delegating: [["delgating", 3], ["delagating", 3]], delegation: [["delgation", 5], ["deligation", 2]], delete: [["delte", 16], ["delet", 7]], deleted: [["delted", 8], ["deteted", 2]], deletedid: [["deleteid", 6]], deletes: [["delets", 10], ["deltes", 4]], deleting: [["deleteing", 5]], deliberately: [["delibrately", 3], ["deliberatly", 3]], delimited: [["delimitted", 10], ["delimeted", 5], ["delimted", 4]], delimiter: [["delimeter", 13], ["delimter", 5], ["demiliter", 2], ["delimitier", 2], ["delimitor", 2]], delimiters: [["delimitors", 7], ["delimeters", 4], ["delemiters", 2], ["delimieters", 2]], deliver: [["delivery", 3], ["deviver", 2]], delivery: [["deliver", 6], ["delviery", 2], ["delievery", 2]], demonstrate: [["demostrate", 4], ["demonstrrate", 4], ["demonstract", 3]], demonstrates: [["demostrates", 22], ["dempnstrates", 2], ["demostartes", 2], ["demonstates", 2], ["demostrats", 2]], dendrogram: [["dendogram", 13]], density: [["desnity", 3], ["densifyt", 2]], dependencies: [["dependecies", 72], ["dependancies", 69], ["depedencies", 33], ["depdendencies", 28], ["dependences", 18]], dependency: [["dependecy", 35], ["dependancy", 28], ["depedency", 22], ["depdendency", 15], ["depenency", 12]], dependent: [["dependant", 63], ["depdendent", 8], ["depedent", 7], ["dependend", 5], ["depandant", 4]], depending: [["depening", 6], ["depeding", 6], ["depeinding", 3], ["dpeending", 2], ["depedning", 2]], depletes: [["depleats", 6]], deploy: [["deply", 15], ["deploye", 7], ["eploy", 3], ["deplou", 2], ["depoy", 2]], deploying: [["deplying", 8], ["deplyoing", 7]], deployment: [["deploymnet", 11], ["deployement", 10], ["deloyment", 5], ["deploment", 4], ["deplyment", 4]], deployments: [["deployements", 3], ["deploymens", 2], ["deplyoments", 2], ["deployents", 2]], deploys: [["deployes", 7]], deprecated: [["depricated", 30], ["deprected", 20], ["depracated", 13], ["depreciated", 12], ["deprectated", 10]], deprecatedquery: [["depricatedquery", 5]], derivationfailed: [["derivateionfailed", 5]], derivatives: [["derivates", 3], ["derviatives", 2], ["derivitives", 2]], derived: [["derrived", 4], ["drrived", 2], ["dervied", 2], ["dervived", 2], ["drived", 2]], descendant: [["descendent", 13], ["decendant", 5]], descendants: [["descendents", 24], ["decendants", 9], ["descedents", 2], ["decendents", 2]], descending: [["decending", 10], ["decsending", 2]], descent: [["decent", 6], ["desent", 3]], describe: [["decribe", 12], ["desribe", 10], ["descrive", 3], ["descibe", 3], ["descrbe", 3]], described: [["decribed", 8], ["descibed", 6], ["desribed", 5], ["bescribed", 5], ["descirbed", 4]], describes: [["desribes", 5], ["descibes", 2], ["destribes", 2], ["descirbes", 2]], describing: [["desciribing", 5], ["desribing", 3], ["descrbing", 2], ["discribing", 2]], description: [["decription", 37], ["descrption", 13], ["desription", 13], ["descriptino", 13], ["desciption", 11]], descriptive: [["descritive", 4], ["desriptive", 3]], descriptor: [["decriptor", 6], ["descriptior", 4], ["decsriptor", 2], ["descritor", 2], ["descruptor", 2]], deserved: [["deverved", 7]], design: [["desgin", 10], ["desing", 6], ["deisgn", 5], ["dessign", 2], ["disign", 2]], designed: [["desigend", 4], ["desinged", 4], ["desgined", 4], ["deigned", 2]], designing: [["desigining", 3], ["desinging", 2]], desirable: [["desireable", 26]], desktop: [["dektop", 4], ["dekstop", 4], ["desctop", 2]], destination: [["destionation", 10], ["destinatino", 7], ["destintation", 4], ["destianation", 4], ["desitnation", 4]], destinations: [["destionations", 8], ["desinations", 2]], destroy: [["destory", 42], ["dstroy", 7], ["detroy", 2], ["distroy", 2]], destroyed: [["destoryed", 6], ["destroyd", 2]], destroys: [["destoys", 8], ["destroyes", 5], ["destorys", 2]], destructive: [["desctructive", 3], ["destructuve", 2]], desugars: [["desguars", 14]], detach: [["detatch", 15], ["dettach", 4], ["ditach", 2]], detached: [["dettached", 5]], detachservice: [["deattachservice", 6]], detailed: [["detailled", 14], ["details", 6], ["detaild", 4]], details: [["detials", 7], ["detals", 4], ["deatils", 4], ["detaile", 3], ["detalis", 3]], detected: [["defected", 4], ["deteced", 2], ["detectd", 2]], detection: [["dection", 3], ["detector", 2], ["dedection", 2]], determine: [["determin", 38], ["deteremine", 10], ["deterimine", 7], ["detirmine", 4], ["detemine", 2]], determines: [["determins", 50], ["detemines", 6], ["dtermines", 2], ["determiens", 2]], determining: [["determing", 15]], deterministic: [["determinstic", 53], ["determinist", 3], ["determinsitic", 2]], develop: [["devleop", 5], ["develope", 3], ["dvelop", 2], ["devalop", 2]], developed: [["developped", 14], ["developer", 2], ["developted", 2]], developer: [["developper", 23], ["deveveloper", 4], ["develoer", 3], ["develper", 3], ["deveoper", 2]], developers: [["developpers", 28], ["developes", 4], ["develoeprs", 3], ["develoers", 2], ["devlopers", 2]], developing: [["developping", 22], ["develping", 4]], development: [["developement", 64], ["develoment", 14], ["devlopment", 10], ["developemnt", 9], ["developpement", 4]], deviation: [["diviation", 16], ["devation", 5], ["devaition", 2]], device: [["devide", 9], ["deivce", 4], ["devcie", 3], ["devie", 2], ["divice", 2]], devices: [["deivces", 3], ["devics", 2], ["decices", 2]], devirtualized: [["devirtalized", 4], ["devirualized", 2]], diagnostic: [["diagnosic", 7], ["dianostic", 3], ["diagonostic", 2], ["dagnostic", 2], ["diagonstic", 2]], diagnostics: [["diagnostis", 2], ["diagostics", 2], ["diagnotics", 2]], dict: [["dist", 6], ["dcit", 4]], dictionary: [["dictionnary", 43], ["dictonary", 11], ["dictionairy", 4], ["dicitonary", 3], ["dictionaly", 3]], didn: [["did", 5]], difference: [["different", 13], ["diffrence", 2], ["differene", 2], ["diffence", 2], ["differnce", 2]], different: [["differnt", 47], ["diferent", 26], ["differnet", 14], ["differen", 12], ["diffrent", 11]], differentiate: [["differenciate", 20], ["diffrentiate", 5], ["differentitate", 2]], differentiation: [["differentation", 3], ["diffentiation", 2]], difficult: [["dificult", 3], ["difficule", 3], ["difficut", 2]], dimension: [["dimention", 15], ["dimenion", 6], ["diemnsion", 6], ["dimenstion", 3], ["demension", 2]], dimensional: [["dimentional", 5], ["dimensonal", 2]], dimensions: [["dimentions", 7], ["dimenions", 5], ["dimmensions", 2], ["demensions", 2]], direction: [["diraction", 3], ["directon", 3], ["direcetion", 2], ["direcrion", 2]], directive: [["direcitve", 9], ["direcive", 2], ["directiv", 2]], directives: [["direcitves", 20], ["directves", 4], ["diretives", 2]], directly: [["direclty", 20], ["direcly", 6], ["diretly", 5], ["directory", 5], ["directy", 5]], director: [["directeur", 8]], directories: [["directorys", 10], ["directoris", 3], ["directoryies", 3], ["directores", 3], ["direectories", 2]], directory: [["direcotry", 71], ["diretory", 23], ["director", 16], ["directoy", 14], ["direcory", 9]], dirtyartifacts: [["diryartifacts", 6]], disable: [["disbale", 15], ["diable", 7], ["disale", 3], ["disenable", 2], ["disalbe", 2]], disabled: [["disabed", 9], ["disbaled", 9], ["disbled", 7], ["diabled", 6], ["disalbed", 3]], disappeared: [["dissapeared", 6], ["disappered", 3]], disassembler: [["dissasembler", 7]], disaster: [["distater", 3], ["disater", 3], ["desaster", 2], ["distaster", 2]], discipline: [["discpline", 16]], disconnect: [["dissconect", 6], ["disonnect", 4], ["disconect", 3], ["disconnet", 2], ["discontect", 2]], discovered: [["disovered", 4], ["discoverred", 2], ["dicsovered", 2], ["discoverd", 2]], discovery: [["disovery", 7], ["discover", 6], ["discvoery", 4], ["diecovery", 2], ["disocvery", 2]], discrete: [["discreet", 9], ["dicsrete", 2]], discriminated: [["discrimanted", 12]], discussion: [["discusion", 6], ["dicussion", 4], ["disucssion", 3], ["discustion", 2], ["disucussion", 2]], disk: [["disek", 9], ["disc", 5], ["dist", 3]], dispatch: [["dispath", 6], ["dispacth", 5]], dispatcher: [["dipatcher", 15], ["dispathcer", 3]], display: [["dispaly", 15], ["diplay", 11], ["dislay", 10], ["siplay", 2], ["disply", 2]], displayed: [["diplayed", 7], ["dispalyed", 4], ["dislayed", 3], ["displyed", 2], ["dipslayed", 2]], displaying: [["dispalying", 6]], displays: [["displayes", 4], ["displaus", 2]], dispose: [["dipose", 6]], distinct: [["distint", 3], ["distinc", 3], ["distict", 2]], distinguish: [["disinguish", 9], ["distiguish", 5], ["distinguis", 2], ["distinguesh", 2], ["distingish", 2]], distinguished: [["distinquished", 4], ["distinuished", 2], ["distinguised", 2]], distributed: [["distrubted", 5], ["distibuted", 5], ["distrubuted", 4], ["distrbuted", 4], ["disributed", 4]], distribution: [["ditribution", 11], ["distrubution", 4], ["distribtion", 3], ["distrobution", 2], ["distribuiton", 2]], distutils: [["distuitsl", 6]], divided: [["devided", 13], ["divded", 11], ["divvied", 2]], division: [["divsion", 3], ["divison", 3], ["devision", 2]], dmtaskdestroy: [["dmtaskdestory", 9]], docker: [["dockter", 9], ["dcoker", 6], ["doker", 5], ["docke", 3], ["dockrer", 3]], dockerfile: [["dockefile", 25]], document: [["docuemnt", 7], ["documetn", 5], ["documment", 4], ["doccument", 2], ["ocument", 2]], documentation: [["documenation", 93], ["documention", 34], ["documentaion", 23], ["documantation", 10], ["documentaiton", 8]], documents: [["dokuments", 3], ["documentats", 2], ["documens", 2]], does: [["dose", 11], ["doesn", 5], ["doest", 4], ["ddes", 3], ["deos", 2]], doesn: [["don", 42], ["doens", 24], ["dosen", 9], ["does", 9], ["doen", 7]], domain: [["domai", 5], ["doman", 5], ["doamin", 3], ["domainy", 2]], don: [["doesn", 14], ["dont", 10], ["donn", 3], ["dn", 2]], done: [["one", 4], ["doen", 3], ["dont", 2], ["none", 2]], donecopying: [["donecoping", 9]], dotnet: [["dotnew", 6], ["donet", 2], ["dotnent", 2]], double: [["doublc", 4], ["doubl", 3], ["doubule", 2]], download: [["dowload", 14], ["downlaod", 14], ["donwload", 14], ["downnload", 2], ["downlod", 2]], downloaded: [["downlaoded", 10], ["dowloaded", 6], ["doanloaded", 2], ["doqwnloaded", 2]], downloading: [["donwloading", 8], ["downlading", 2], ["dowloading", 2], ["downloadinng", 2]], downloads: [["dowloads", 13], ["downlaods", 7], ["downloands", 2], ["donwloads", 2]], dragonfly: [["drgonfly", 4], ["drgaonfly", 2]], driver: [["dirver", 10], ["drive", 3]], dropdown: [["dropdwn", 3], ["dropdwon", 3], ["drodown", 2]], dsl: [["dls", 11]], due: [["do", 14], ["duye", 3], ["die", 2]], dumb: [["dump", 7]], duplicate: [["duplcate", 53], ["dublicate", 5], ["dupliate", 3], ["dupicate", 2], ["duplciate", 2]], duplicated: [["duplucated", 8], ["dumplicated", 4]], duplicates: [["duplicattes", 3], ["douplicates", 2], ["dupliates", 2], ["dulicates", 2]], duration: [["durration", 3], ["duraiton", 2], ["duaration", 2], ["duratino", 2], ["duratoin", 2]], during: [["durring", 11], ["duing", 4], ["duirng", 3], ["durint", 2], ["druing", 2]], dustthreshold: [["dustthreshhold", 6]], dynamic: [["dyanmic", 16], ["dinamic", 2], ["dyanamic", 2], ["dnymaic", 2], ["dynmaic", 2]], dynamically: [["dinamically", 25], ["dynamicly", 8], ["dynamicaly", 5], ["dynmically", 4], ["dynically", 3]], each: [["eacy", 4], ["eeach", 3], ["earch", 3], ["reach", 3], ["ech", 3]], earlier: [["eariler", 6], ["ealier", 4], ["earier", 2]], easier: [["eaiser", 8], ["easer", 2], ["easyer", 2], ["easiest", 2]], easiest: [["easist", 7], ["easies", 3]], easily: [["easly", 8], ["easy", 7], ["easilly", 7], ["eaily", 3], ["easyily", 3]], easy: [["esay", 8], ["easily", 4], ["ease", 3], ["eeasy", 2]], ecrecovery: [["ecreovery", 10]], edited: [["editted", 10], ["editied", 3]], editing: [["editting", 20], ["editiong", 2], ["edition", 2]], effect: [["affect", 22], ["efffect", 3], ["effeect", 3], ["effet", 2], ["effict", 2]], effective: [["effctive", 4], ["eective", 2]], efficiency: [["efficency", 3], ["effeciency", 3]], efficient: [["effecient", 13], ["efficent", 9], ["effiecient", 3], ["effictient", 3], ["effiicent", 2]], efficiently: [["effiently", 5], ["effeciently", 4], ["efficently", 4]], efforts: [["effects", 4], ["effors", 4]], either: [["ether", 12], ["wither", 5], ["eiter", 3], ["neither", 3], ["eithe", 3]], elapsed: [["elpased", 3], ["ellapsed", 3]], elasticsearch: [["elastisearch", 10], ["elaticsearch", 5], ["elasticseach", 4], ["elsasticsearch", 3], ["elasticserach", 3]], electron: [["elecrton", 6], ["election", 3], ["electon", 3], ["elctron", 3], ["electrong", 3]], element: [["elemnt", 7], ["elment", 5], ["elemenent", 3], ["elemet", 3], ["elelment", 2]], elements: [["elemnts", 13], ["elments", 12], ["elemens", 3], ["elemetns", 2], ["elemenets", 2]], elicit: [["elecit", 6]], eligible: [["eligable", 13], ["eligble", 2], ["elegible", 2]], eliminate: [["elminate", 3], ["elimnate", 3], ["elimimate", 2]], eliminates: [["elimates", 24]], ellipsis: [["elipsis", 9]], elliptic: [["eliptic", 6]], else: [["elseif", 10]], elsewhere: [["elswhere", 6], ["elsehwere", 2], ["elsewere", 2], ["elesewhere", 2]], email: [["tmail", 8], ["mail", 7], ["emai", 3], ["emial", 2]], embedded: [["embeded", 43], ["emebedded", 3], ["embdedded", 3], ["embbeded", 2]], emitted: [["emited", 13], ["emmitted", 12], ["emmited", 10], ["omitted", 2]], emitter: [["emiter", 9]], emitting: [["emiting", 4], ["emittng", 2]], emitupdates: [["emitupdats", 20]], empty: [["emtpy", 32], ["emptry", 12], ["epmty", 8], ["empy", 4], ["emply", 3]], enable: [["enbale", 11], ["enalbe", 8], ["eanble", 5], ["enalble", 3], ["enabe", 2]], enabled: [["enalbed", 9], ["enbaled", 4], ["enabeld", 4], ["eanbled", 3], ["enables", 2]], enables: [["enabls", 4], ["enabled", 2]], enabling: [["enableing", 5], ["enablig", 2]], encapsulated: [["encapsuled", 4], ["incapsulated", 2]], encapsulates: [["encapsualtes", 4], ["encpasulates", 2], ["enapsulates", 2]], encoding: [["enconding", 11], ["ecoding", 4], ["encodind", 4], ["decoding", 2], ["encofing", 2]], encountered: [["enountered", 12], ["encounterd", 3], ["encounted", 3], ["encoutnered", 2]], encountering: [["encoutering", 9]], encourage: [["encourge", 10], ["enourage", 2]], encouraged: [["encauraged", 2], ["encourged", 2], ["encourarged", 2], ["encoraged", 2]], encrypt: [["encypt", 2], ["encrpyt", 2], ["encrpt", 2]], encrypted: [["encryped", 4], ["ecrypted", 3], ["encrpyted", 3], ["encrpted", 3], ["encryoted", 2]], encrypting: [["encryping", 8]], encryption: [["envryption", 5], ["encrytion", 4], ["encrpytion", 3], ["encyption", 3], ["excryption", 3]], endian: [["enadian", 4], ["endiant", 2]], endianness: [["endianess", 13]], endpoint: [["enpoint", 32], ["endpoing", 6], ["endpint", 6], ["ednpoint", 6], ["endoint", 4]], endpoints: [["enpoints", 6], ["endopints", 3], ["endspoints", 2]], enforce: [["enfore", 8], ["envorce", 4], ["enfoce", 2], ["enofrce", 2]], enforced: [["inforced", 3], ["enforces", 3]], engine: [["enigne", 3], ["enginer", 3], ["engione", 2]], enhanced: [["enchanced", 7], ["ehnanced", 2]], enhancement: [["enhacement", 3], ["enhalcement", 3], ["enchancement", 2], ["enahancement", 2]], enhancements: [["enhancments", 13], ["enhacements", 5], ["enchancements", 5]], enough: [["enought", 24], ["enougth", 4], ["enogh", 2], ["enouh", 2]], ensure: [["insure", 29], ["asure", 7], ["enusre", 3]], ensures: [["insures", 6], ["enusres", 3], ["unsures", 3]], ensuring: [["insuring", 9]], enterprise: [["enteprise", 7], ["entreprise", 5], ["enterpise", 4]], entire: [["entiere", 3], ["entre", 2], ["enitre", 2], ["entive", 2]], entities: [["entites", 12], ["entitys", 5], ["entitites", 3], ["enities", 2], ["entries", 2]], entity: [["enitity", 6], ["entitiy", 4], ["enity", 2], ["entiry", 2], ["entiy", 2]], entityid: [["enitityid", 4], ["enityid", 4], ["entiyid", 2]], entries: [["entires", 16], ["entris", 4], ["entried", 2], ["enteries", 2]], entry: [["entrie", 5], ["enty", 2], ["enrty", 2], ["entr", 2], ["entery", 2]], environment: [["enviroment", 173], ["enviornment", 66], ["environemnt", 52], ["envrionment", 42], ["environement", 39]], environments: [["enviroments", 22], ["enviornments", 13], ["environemnts", 10], ["envrionments", 4], ["evironments", 4]], epoch: [["poch", 3], ["epoc", 3]], equipped: [["equiped", 9]], equivalent: [["equivilant", 8], ["equivelant", 8], ["equivilent", 7], ["equivelent", 6], ["equivlaent", 5]], ericsson: [["erisson", 7]], erroneous: [["errornous", 13], ["erronous", 2], ["erronius", 2]], erroneously: [["erronously", 4], ["erronenously", 2]], error: [["errror", 27], ["err", 21], ["erorr", 17], ["erro", 10], ["eror", 8]], errorpattern: [["errorparttern", 6]], errors: [["erros", 26], ["errrors", 8], ["erorrs", 5], ["errros", 4]], escape: [["scape", 3], ["espace", 2], ["esacpe", 2]], especially: [["specially", 11], ["expecially", 5], ["esepcially", 5], ["espeically", 4], ["espcially", 3]], essentially: [["esentially", 3], ["essentiatlly", 2], ["essential", 2], ["essentialy", 2], ["essentailly", 2]], establish: [["estblish", 4], ["esablish", 3], ["establsih", 2]], established: [["etablished", 3], ["estabilished", 3]], estimote: [["estimtoe", 6]], etc: [["ect", 10], ["ec", 3], ["tec", 2], ["etch", 2], ["egc", 2]], evaluate: [["evalute", 14], ["evaulate", 13], ["evaludate", 8], ["evalaute", 4], ["evluate", 2]], evaluated: [["evaludated", 9], ["evaulated", 9], ["evalutated", 6], ["evaluatad", 4], ["revaluated", 3]], evaluates: [["evalutes", 15], ["evaulates", 4], ["evauluates", 2], ["evaluats", 2]], evaluation: [["evalutation", 4], ["evalution", 4], ["evaulation", 4], ["evaluaton", 3], ["evaluatino", 2]], evaluator: [["evalutor", 6], ["evalautor", 2], ["evaulator", 2]], even: [["event", 29]], event: [["even", 44], ["evnet", 10], ["evnt", 4], ["evant", 3], ["vent", 2]], ever: [["every", 19], ["even", 2]], every: [["ever", 21], ["very", 7], ["everyt", 4], ["evry", 3], ["evey", 2]], everyone: [["eyerone", 8], ["eveyone", 2], ["aeveryone", 2]], everything: [["everthing", 16], ["everyting", 15], ["everythign", 6], ["everyhing", 4], ["eveything", 3]], eviction: [["evcition", 7], ["eviciton", 2]], exactly: [["exaclty", 11], ["exacly", 7], ["excatly", 6], ["exacty", 4], ["exectly", 2]], example: [["exmaple", 92], ["exemple", 36], ["exampe", 14], ["examle", 12], ["exmple", 8]], examples: [["exmaples", 18], ["exaples", 8], ["exampes", 6], ["exapmles", 5], ["exampels", 4]], exceeds: [["exeeds", 6]], excellent: [["excelent", 6], ["exellent", 4]], except: [["expect", 31], ["exept", 8], ["accept", 6], ["execept", 4], ["execpt", 4]], exception: [["exeption", 17], ["excpetion", 12], ["execption", 11], ["exeception", 6], ["expection", 5]], exceptions: [["exeptions", 5], ["eexceptions", 4], ["execptions", 4], ["excetpions", 3], ["excpetions", 2]], excessive: [["exessive", 5], ["exceessive", 2]], exclude: [["exlude", 10], ["exculde", 6], ["exclode", 4], ["exlcude", 4], ["ecxlude", 2]], excluded: [["exluded", 7], ["exclued", 2], ["exlcuded", 2]], excludes: [["includes", 4], ["exludes", 2]], excluding: [["exluding", 6], ["exclusing", 2]], exclusive: [["exlusive", 4], ["exclusice", 3], ["exlcusive", 2], ["exclussive", 2], ["exxlusive", 2]], executable: [["exectuable", 57], ["executeable", 9], ["exececutable", 9], ["excutable", 5], ["executbale", 2]], execute: [["excute", 14], ["exectute", 8], ["execure", 4], ["exceute", 3], ["execut", 2]], executed: [["excuted", 14], ["exectuted", 9], ["exectued", 8], ["exectured", 5], ["exected", 5]], executing: [["exeucting", 7], ["exectuing", 3], ["edecuting", 2], ["execunting", 2], ["execing", 2]], execution: [["exection", 24], ["exeuction", 12], ["exectution", 8], ["excecution", 7], ["executon", 6]], executors: [["exeuctors", 2], ["excecutors", 2], ["exeutors", 2]], exercise: [["excercise", 21], ["exersize", 5], ["exerise", 2], ["eercise", 2], ["exercice", 2]], exercised: [["excercised", 4], ["exercsied", 2]], exercises: [["excercises", 12], ["exercices", 7], ["exerises", 3]], exhaustive: [["exhausitve", 5], ["exhuastive", 4], ["exahustive", 2]], exist: [["exit", 20], ["exits", 7], ["exsist", 6], ["exixt", 3], ["exsit", 3]], existence: [["existance", 105], ["existense", 2]], existent: [["existant", 88]], existing: [["exiting", 37], ["exisiting", 29], ["exisitng", 20], ["exising", 13], ["exsiting", 11]], exists: [["exsists", 19], ["exits", 9], ["exsits", 3], ["existst", 2]], exit: [["exist", 11]], expand: [["expend", 4], ["exand", 3]], expanded: [["expended", 5], ["exapanded", 5], ["expaned", 4]], expect: [["except", 7], ["experct", 2], ["expecg", 2]], expectation: [["expection", 4], ["expactation", 3], ["expecation", 2]], expectations: [["expecations", 7], ["expections", 5]], expected: [["exptected", 13], ["expeceted", 8], ["exepcted", 7], ["expeced", 4], ["excepted", 4]], expects: [["excepts", 2], ["experts", 2], ["expectes", 2]], expense: [["expesne", 8]], experience: [["experince", 3], ["expirience", 3], ["exprerience", 2], ["expereince", 2], ["experiance", 2]], experiences: [["expiriences", 3], ["expriences", 2], ["experienecs", 2]], experiment: [["experiement", 14], ["experimental", 7], ["experimient", 3], ["vexperiment", 2], ["expiriment", 2]], experimental: [["experiemental", 6], ["exprimental", 2], ["experimantal", 2], ["exerpimental", 2], ["experimentatl", 2]], expire: [["expiry", 8], ["exipre", 2]], explaining: [["explainig", 3], ["explaing", 2], ["explaning", 2], ["expaining", 2]], explanation: [["explaination", 34], ["explantion", 2], ["explination", 2]], explicit: [["explict", 28], ["expicit", 6], ["explicity", 4], ["expilcit", 2]], explicitly: [["explicitely", 177], ["explictly", 151], ["explicity", 41], ["explcitly", 12], ["expicitly", 5]], explore: [["expore", 4], ["explorer", 3]], explored: [["explorer", 32]], explorer: [["explore", 4], ["expolorer", 3]], exponential: [["expontential", 3], ["exponental", 2], ["exponetial", 2]], export: [["expot", 3], ["exprt", 2], ["exort", 2], ["xport", 2]], expression: [["expresion", 25], ["expresssion", 11], ["experssion", 5], ["epxression", 3], ["expressioin", 2]], expressions: [["expresions", 7], ["expessions", 2], ["experessions", 2]], extend: [["exend", 4], ["extand", 2]], extended: [["expended", 6], ["extented", 5], ["extendend", 3]], extensibility: [["extensiblity", 3], ["extensibity", 2], ["extensibilty", 2]], extension: [["extention", 53], ["extensionn", 16], ["extenstion", 12], ["extenion", 7], ["exension", 6]], extensions: [["extentions", 47], ["extenstions", 11], ["extenions", 4], ["evetensions", 2], ["extensios", 2]], extent: [["extend", 27]], external: [["exernal", 6], ["extern", 5], ["extrenal", 4], ["extarnal", 3], ["exteranl", 3]], extract: [["exract", 8], ["extrat", 4], ["extrac", 3], ["exctract", 3]], extracting: [["extrating", 4], ["extraciong", 2], ["extarcting", 2], ["extracing", 2]], extremely: [["extremly", 17], ["extremeley", 9], ["exteremely", 3], ["extreme", 3], ["extermely", 2]], fabrikam: [["fabrikma", 6]], facilitate: [["faciliate", 15]], facilities: [["facilites", 6]], factory: [["facotry", 4], ["factora", 3]], fahrenheit: [["farenheit", 19]], failed: [["faild", 10], ["failt", 7], ["faled", 3], ["failued", 2], ["failde", 2]], fails: [["failes", 41], ["failed", 2]], failure: [["faulure", 3], ["falure", 2], ["failture", 2]], failureoccurred: [["failureoccured", 7]], failures: [["failiures", 4], ["faitures", 2], ["falures", 2], ["faliures", 2], ["failutres", 2]], fallback: [["falback", 2], ["fallbak", 2], ["failback", 2]], false: [["flase", 11], ["fasle", 11], ["fals", 6], ["fales", 4], ["fase", 3]], falsy: [["falsey", 6]], familiar: [["familar", 8], ["familier", 3], ["fimiliar", 3]], far: [["fare", 5], ["fair", 2]], fashion: [["fasion", 9], ["fashon", 8], ["fassion", 2]], fastest: [["fatest", 4], ["fasted", 2]], favorite: [["favourite", 7], ["favorit", 3], ["fvorite", 2]], feature: [["feauture", 7], ["feture", 5], ["featue", 5], ["featuer", 5], ["feaure", 2]], features: [["featuers", 9], ["feautures", 7], ["fetures", 7], ["feautres", 6], ["featues", 6]], february: [["feburary", 23], ["febuary", 5], ["febraury", 2]], feedback: [["feeback", 10], ["feedack", 4], ["feadback", 2]], feel: [["fell", 9], ["freel", 4], ["free", 2]], fetches: [["fetchs", 16], ["fetchss", 2], ["fetched", 2]], field: [["filed", 50], ["feild", 6], ["fiels", 3]], fields: [["fileds", 24], ["fiels", 7], ["feilds", 4], ["fieds", 2]], file: [["fiel", 11], ["fie", 6], ["filem", 5], ["fild", 4], ["flie", 3]], files: [["fiels", 5], ["fils", 3], ["fies", 2], ["filea", 2], ["filed", 2]], filesystem: [["fileystem", 16], ["filesytem", 10], ["filsystem", 3]], fill: [["fil", 10], ["full", 4]], filter: [["filer", 23], ["fitler", 3], ["fileter", 2]], filtered: [["fitlered", 3], ["fitered", 2], ["filterd", 2]], finally: [["finaly", 14], ["finnally", 2], ["fianlly", 2], ["finnaly", 2]], find: [["fine", 14], ["found", 5], ["finde", 4], ["fild", 2]], fine: [["file", 4], ["find", 2]], finished: [["fininshed", 10], ["finsihed", 6], ["finsished", 2]], finishes: [["finishs", 6], ["finsihed", 3]], firefox: [["foirefox", 12], ["firfox", 4], ["firefix", 3], ["ffirefox", 2]], first: [["fist", 47], ["firsrt", 16], ["frist", 10], ["firt", 9], ["firstly", 8]], firstly: [["first", 10], ["fistly", 2]], fit: [["fix", 5], ["fir", 3]], fixes: [["fixed", 4], ["fixex", 2], ["fixs", 2], ["fixues", 2]], flexibility: [["flexiblity", 20], ["flexability", 5], ["flexbility", 3], ["flexibilty", 3], ["flexiability", 2]], flexible: [["flexiable", 6], ["flexibile", 5], ["flexable", 3], ["felxible", 2]], flightid: [["flighid", 7]], float: [["flaot", 5], ["foat", 4], ["flot", 3], ["flat", 2]], floating: [["loating", 4], ["flaoting", 3]], focusable: [["focussable", 11]], focused: [["focussed", 50]], focusing: [["focussing", 10]], folder: [["foler", 14], ["fodler", 7], ["golder", 5], ["forlder", 4], ["folter", 4]], follow: [["folow", 7]], followed: [["follwed", 5], ["folllowed", 2], ["folled", 2]], following: [["follwing", 47], ["folowing", 24], ["follwoing", 14], ["folling", 14], ["folowwing", 9]], font: [["dont", 6]], for: [["or", 53], ["fo", 51], ["of", 36], ["fro", 34], ["to", 30]], forbidden: [["forbiden", 6]], force: [["fore", 5], ["forec", 2], ["foce", 2]], forcegemini: [["foregemini", 8]], foreseeable: [["forseeable", 12]], forget: [["foget", 4], ["forgot", 3], ["forgett", 2]], form: [["from", 30], ["for", 13], ["orm", 2]], format: [["fromat", 5], ["formant", 2], ["fomart", 2], ["formet", 2], ["formt", 2]], formatted: [["formated", 67], ["formafted", 2], ["formatter", 2]], formatter: [["formater", 3], ["formmater", 2], ["fromatter", 2]], formatting: [["formating", 26]], formerly: [["formely", 4], ["formally", 3]], formula: [["forumla", 4], ["formulae", 3]], forward: [["foward", 19], ["forwoard", 4], ["forwad", 4], ["froward", 3], ["forwrad", 2]], forwarded: [["forwared", 5], ["forearded", 4], ["fowarded", 2]], forwarding: [["fowarding", 4], ["forwardwing", 2]], found: [["find", 15], ["foudn", 6], ["fond", 2], ["foung", 2], ["fount", 2]], foundation: [["fundation", 3], ["foundnation", 2], ["foudnation", 2], ["foundaiton", 2], ["foundatiion", 2]], foundations: [["fundations", 14]], four: [["for", 8]], fourth: [["fouth", 19], ["forth", 9]], fragment: [["frament", 5], ["fragemnt", 2], ["fragmnet", 2], ["framgment", 2], ["fragmet", 2]], fragments: [["fragements", 4], ["framgents", 3]], frame: [["frmae", 4], ["fram", 2]], framework: [["farmework", 39], ["framwork", 32], ["frameowrk", 9], ["famework", 4], ["frameowkr", 3]], free: [["freee", 3], ["fee", 2], ["freely", 2]], frequency: [["frequent", 8], ["freqency", 6], ["frquency", 2], ["frequeny", 2], ["frequence", 2]], from: [["form", 224], ["fro", 17], ["fron", 17], ["fromt", 12], ["rom", 11]], fromstr: [["frmstr", 6]], front: [["fron", 7], ["font", 6]], frontend: [["fronend", 4], ["frotend", 4], ["fontend", 3], ["frontent", 2]], fulfill: [["fulfil", 7], ["fullfill", 5], ["fullfil", 4]], fulfilled: [["fullfilled", 11]], fulfilling: [["fullfilling", 6]], fulfillment: [["fullfillment", 6]], full: [["fully", 5], ["fulle", 3], ["fill", 3], ["fule", 2], ["fall", 2]], fully: [["full", 9], ["fuly", 3], ["fullly", 2], ["fiully", 2]], function: [["funciton", 133], ["funtion", 79], ["fucntion", 49], ["fuction", 33], ["funcion", 19]], functional: [["funcitonal", 5], ["functionnal", 4], ["funtional", 3], ["fuctional", 3]], functionalities: [["functionnalities", 10]], functionality: [["functionallity", 17], ["functionnality", 8], ["funtionality", 8], ["funcionality", 8], ["fucntionality", 3]], functions: [["funtions", 27], ["fucntions", 13], ["funcions", 11], ["funcitons", 10], ["fuctions", 8]], funding: [["founding", 6]], further: [["futher", 56], ["furhter", 6], ["furter", 5], ["furthur", 5]], furthermore: [["futhermore", 8], ["furthemore", 4]], future: [["furture", 13], ["futhure", 6], ["feature", 5], ["futur", 3], ["futute", 2]], gadget: [["gaget", 9]], gallery: [["galary", 4], ["gallerya", 2]], gateway: [["gatway", 6], ["gatewa", 4], ["gatweway", 2]], gatsby: [["gatbsy", 8], ["gastby", 7], ["gatsy", 2], ["gatby", 2]], gauge: [["guage", 13], ["gouge", 2]], gcf: [["gfc", 7]], general: [["genral", 6], ["generatl", 2], ["gneral", 2]], generalized: [["generalised", 6], ["generlized", 2], ["generalise", 2]], generally: [["generaly", 7], ["general", 4], ["enerally", 2]], generate: [["genrate", 13], ["genereate", 10], ["genreate", 4], ["generte", 4], ["generat", 3]], generated: [["gerated", 5], ["generatd", 4], ["genearted", 3], ["genereated", 3], ["generaged", 3]], generates: [["generats", 8], ["gnerates", 2]], generating: [["generation", 3], ["genreating", 2], ["genrating", 2], ["generateing", 2]], generation: [["gneration", 3], ["generatiom", 2], ["geneartion", 2], ["generationg", 2]], generator: [["generater", 5], ["geneartor", 2]], generic: [["genetic", 13], ["genereric", 8], ["genric", 7], ["genreic", 2], ["generid", 2]], georgia: [["geoorgia", 9]], get: [["set", 11], ["got", 5], ["grt", 4], ["gett", 2], ["bet", 2]], getelementbyid: [["getelementybyid", 7]], gets: [["sets", 4], ["gehts", 2], ["getrs", 2]], getting: [["geting", 11], ["gettign", 5], ["gettin", 3], ["gettig", 2], ["setting", 2]], ghostsettingsfields: [["ghostsetttingsfields", 6]], github: [["gihub", 17], ["gitub", 5], ["githb", 4], ["gtihub", 3], ["githib", 2]], gitian: [["gitiain", 36]], gitlab: [["gilab", 5], ["github", 2]], given: [["give", 87], ["givne", 5], ["givent", 4], ["givem", 3], ["fiven", 3]], global: [["clobal", 8], ["golbal", 7], ["gloabl", 6], ["globle", 3], ["glabal", 2]], globally: [["globaly", 18], ["globablly", 3], ["gloablly", 3]], going: [["doing", 4], ["goint", 3], ["goign", 2], ["gong", 2], ["goinf", 2]], google: [["goole", 6], ["goolge", 5], ["goocle", 4], ["gogole", 2], ["googla", 2]], governance: [["goverance", 5], ["gevernance", 2]], grab: [["grap", 7], ["grag", 2]], graceful: [["gracefull", 8]], gradient: [["graident", 4], ["graddient", 3], ["grandient", 2], ["gradiant", 2], ["radient", 2]], gradients: [["graidents", 3], ["gardients", 3]], gradle: [["gralde", 6], ["graddle", 2], ["grade", 2]], grafana: [["granafa", 3], ["grafena", 2], ["grafan", 2]], grammar: [["grammer", 9], ["gramar", 4]], graph: [["grpah", 4], ["grapg", 2]], graphql: [["grapql", 5], ["grapqhl", 3], ["grqphql", 3], ["grahpql", 2], ["graphiql", 2]], gray: [["grey", 6]], greater: [["grater", 6], ["greate", 5], ["creater", 5], ["greather", 5], ["greated", 2]], greeting: [["greeding", 4], ["greetinb", 4]], group: [["grou", 9], ["gorup", 5], ["grpoup", 2], ["goup", 2], ["griup", 2]], grouped: [["groupped", 3], ["groouped", 3]], groups: [["gropus", 7], ["gorups", 4], ["grousp", 2]], gryffindor: [["gryfindor", 23]], guarantee: [["gaurantee", 17], ["garantee", 12], ["guaranty", 12], ["gurantee", 8], ["guarentee", 7]], guaranteed: [["guarenteed", 23], ["gauranteed", 10], ["guranteed", 7], ["guarunteed", 5], ["guarantueed", 4]], guarantees: [["guarentees", 25], ["guarantess", 6], ["gurantees", 5], ["gaurantees", 4], ["guaratees", 4]], guardian: [["gardian", 2], ["guarian", 2], ["guardain", 2]], guide: [["guid", 7], ["quide", 3], ["guilde", 2], ["gude", 2], ["guild", 2]], guidelines: [["guidlines", 27], ["guildlines", 3], ["guidleines", 2]], hadamard: [["hamamard", 8]], hand: [["hang", 4], ["hande", 2]], handful: [["handfull", 9]], handle: [["hanlde", 20], ["handel", 6], ["hande", 3], ["handl", 2]], handled: [["handeled", 5], ["handles", 5]], handleimagesuccess: [["handleimagescucess", 6]], handler: [["hanlder", 28], ["hander", 17], ["hadlers", 8], ["handker", 3], ["hancler", 2]], handlers: [["handers", 3], ["handlders", 3]], handles: [["hanldes", 12], ["handlers", 3]], handling: [["handing", 5], ["handlig", 4], ["hanlding", 4], ["handlign", 3], ["handlining", 2]], happened: [["happend", 35], ["happenned", 9], ["happended", 5]], happens: [["happends", 5], ["happenes", 4], ["heppens", 2]], hardware: [["harware", 4], ["hardwire", 3], ["harwdare", 2]], has: [["have", 78], ["as", 48], ["is", 22], ["hs", 6], ["was", 5]], hasequivalentsibling: [["hasequivilantsibling", 6]], hash: [["has", 71], ["fash", 2]], hashtables: [["hastables", 10]], hasn: [["hasen", 28], ["haven", 3]], hasstoppedcontainer: [["hasstopedcontainer", 9]], hasstoppedsandbox: [["hasstopedsandbox", 9]], have: [["has", 122], ["had", 16], ["ahve", 14], ["hav", 7], ["gave", 7]], haven: [["havn", 5], ["have", 2]], having: [["hving", 4], ["havind", 3], ["haveing", 2], ["hvaing", 2], ["haing", 2]], header: [["hhader", 7], ["headder", 4], ["heade", 4]], headers: [["heades", 4], ["headeres", 2]], health: [["heath", 13], ["healt", 6], ["healthc", 4], ["haalth", 2]], healthcheck: [["heathcheck", 10], ["healtcheck", 9], ["healthchech", 4]], healthy: [["healty", 13], ["health", 3], ["healthey", 2]], heartbeat: [["hearbeat", 8], ["heatbeat", 2], ["hearthbeat", 2]], heavily: [["heavly", 4], ["hearily", 2], ["heaviliy", 2], ["hevily", 2]], height: [["hight", 24], ["heigh", 13], ["heigth", 12], ["hieght", 2], ["hegiht", 2]], held: [["help", 5], ["hold", 3]], hello: [["hellow", 6]], helper: [["heper", 4], ["hepler", 4], ["helpr", 3], ["helpet", 3]], helpful: [["helpfull", 10], ["helfpul", 4]], here: [["there", 4], ["her", 3], ["hear", 3], ["where", 3], ["ere", 2]], hero: [["heroe", 5], ["hera", 3], ["hearo", 2]], heterogeneous: [["heterogenous", 28], ["heterogenuous", 2]], hexadecimal: [["hexidecimal", 18], ["hecadecimal", 2], ["hexadecial", 2], ["hexdecimal", 2]], hidden: [["hiden", 5], ["hiddden", 4], ["hide", 2]], hiding: [["hidding", 7]], hierarchical: [["heirarchical", 8], ["hierachical", 5], ["hierarchal", 5], ["hierarchial", 4], ["hierarhcical", 3]], hierarchies: [["hierachies", 5], ["heirarchies", 2]], hierarchy: [["heirarchy", 60], ["hierachy", 15], ["hiearchy", 15], ["hierarcy", 6], ["hieararchy", 5]], high: [["hight", 5], ["hich", 3], ["hig", 2]], higher: [["higer", 4], ["heigher", 2]], highest: [["heighest", 17], ["higest", 7]], highlight: [["hightlight", 39], ["highligh", 4], ["hilight", 4], ["highight", 3], ["highlihgt", 2]], highlighting: [["highligting", 6], ["higlighting", 3], ["hilighting", 2], ["highlighing", 2]], highlights: [["highlihgts", 4], ["highligts", 2]], highly: [["higly", 9], ["high", 2]], histogram: [["historam", 3], ["historgram", 3], ["histgram", 3]], histograms: [["histgrams", 3], ["hisograms", 2], ["historams", 2]], history: [["histroy", 9], ["hisotry", 3]], holding: [["hodling", 10]], homogeneous: [["homogenous", 13]], horizontally: [["horizonally", 3], ["horizontal", 3], ["horiztonally", 2]], horizontalspacing: [["horitontalspacing", 7]], host: [["hos", 4], ["hsot", 4], ["hose", 2]], hostname: [["hostnamee", 4], ["hsotname", 3], ["hostame", 2]], how: [["hot", 10], ["hwo", 5], ["now", 4], ["of", 4], ["who", 2]], html: [["hmtl", 14], ["htlm", 11], ["htm", 11], ["rhtml", 8], ["xml", 4]], http: [["htt", 11], ["htpp", 6], ["htto", 4], ["hhttp", 3], ["htpt", 2]], https: [["ttps", 12], ["hhttps", 9], ["httsp", 5], ["htps", 4], ["httpd", 2]], hundreds: [["hundrets", 3], ["hundereds", 2], ["hunderds", 2], ["hunders", 2]], hyperparameters: [["hyperparamters", 14], ["hyperparamaters", 3]], hyphen: [["hypen", 11]], hyphens: [["hypens", 11]], hystrix: [["hystryx", 6], ["hystix", 2]], icu: [["itu", 17]], ideal: [["idea", 6]], idempotent: [["idempontent", 4], ["idempotant", 3]], identical: [["identitical", 3], ["idential", 3], ["indentical", 2], ["indetical", 2]], identified: [["identifier", 4], ["identifed", 3], ["idenfied", 3], ["indentifed", 2], ["identiified", 2]], identifier: [["identifer", 37], ["indentifier", 16], ["idenfier", 6], ["identfier", 4], ["idenifier", 3]], identifiers: [["identifers", 6], ["indentifiers", 4], ["idenfitiers", 2], ["idenifiers", 2]], identifies: [["identifiers", 5], ["indentifies", 3], ["identifes", 2]], identify: [["ideintify", 37], ["identity", 8], ["indentify", 7], ["idenitfy", 5], ["idenfity", 4]], identifying: [["identifing", 6], ["indentifying", 5]], identities: [["identites", 4], ["identies", 2]], identity: [["indentity", 19], ["identify", 12], ["idenity", 8], ["identitiy", 4], ["identiy", 3]], idiomatic: [["idomatic", 4], ["ideomatic", 3]], idiosyncrasies: [["idiosynchracies", 9], ["idiosyncracies", 2]], idproperty: [["idpropery", 6]], ignore: [["ingore", 16], ["ingnore", 4], ["inore", 2]], ignored: [["igored", 5], ["ignores", 5], ["ignroed", 4], ["ingnored", 2]], ignoring: [["ignoreing", 7], ["ingoring", 7]], illegally: [["illegaly", 8]], image: [["iamge", 9], ["imgage", 8], ["imag", 5], ["uiimage", 4], ["img", 2]], images: [["imges", 8], ["iamges", 8], ["imgaes", 3]], imagine: [["imaging", 15], ["image", 8], ["immagine", 3]], img: [["ing", 4], ["image", 4]], immediate: [["immidiate", 5], ["inmediate", 3]], immediately: [["immediatly", 56], ["inmediately", 14], ["immediatelly", 13], ["immidiately", 11], ["imediately", 7]], immutable: [["immutible", 7], ["inmutable", 3], ["immuatable", 2]], implement: [["impelement", 4], ["implment", 4], ["impliment", 4], ["implemente", 3], ["impelment", 3]], implementation: [["implemenation", 74], ["implemention", 38], ["implmentation", 24], ["implemetation", 15], ["implementaiton", 14]], implementations: [["implementaions", 7], ["implemenations", 6], ["implementions", 6], ["implmentations", 4], ["implementatios", 3]], implemented: [["implmented", 15], ["implented", 11], ["imlemented", 5], ["implimented", 4], ["impelmented", 3]], implementer: [["implementor", 11]], implementers: [["implementors", 11]], implementing: [["implmenting", 7], ["implementng", 3], ["implemtenting", 3], ["implemeting", 3], ["implemneting", 2]], implements: [["implments", 21], ["implementes", 11], ["implents", 6], ["impliments", 3], ["impelments", 3]], implicit: [["implict", 10]], implicitly: [["implicitely", 31], ["implictly", 11], ["implicity", 11], ["implcitly", 2]], import: [["export", 5], ["improt", 4], ["mport", 4], ["impot", 3], ["inport", 2]], important: [["imporant", 13], ["importent", 4], ["importnat", 2]], importantly: [["imporantly", 6]], impossible: [["improssible", 28], ["imposible", 3], ["inpossible", 3], ["imposable", 2], ["impossble", 2]], improve: [["imporve", 10]], improved: [["impoved", 3], ["inproved", 2], ["imporved", 2]], improvement: [["improvment", 6], ["improvemnt", 2]], improvements: [["improvments", 20], ["inprovements", 10], ["imporvements", 2], ["imrovements", 2]], inaccessible: [["inaccesible", 6], ["inacessible", 2]], inadvertently: [["inadvertantly", 26]], include: [["incude", 17], ["inlcude", 12], ["inclue", 8], ["inlude", 4], ["incluide", 3]], included: [["inclued", 4], ["inclided", 3], ["inculded", 3], ["inluded", 2], ["inncluded", 2]], includes: [["incudes", 7], ["inclues", 6], ["inlcudes", 4], ["incldues", 3], ["includs", 3]], including: [["incuding", 12], ["includeing", 6], ["includin", 3], ["inluding", 2], ["inlcuding", 2]], incoming: [["incomming", 33]], incompatibilities: [["imcompatibilities", 6], ["incompatibilies", 2]], incompatible: [["imcompatible", 6], ["uncompatible", 5], ["icompatible", 3], ["iuncomptible", 3], ["incompatable", 2]], incomplete: [["imcomplete", 7], ["incompete", 6], ["uncomplete", 6], ["incimplete", 2], ["incomplet", 2]], inconsistency: [["inconsistancy", 5], ["incosistency", 3], ["inconsitency", 2]], inconsistent: [["inconsistant", 8], ["inconsitent", 5], ["incosistent", 4], ["inconsisitent", 2]], inconvenience: [["inconvience", 5], ["inconvienence", 3]], incorporated: [["incoporated", 3], ["incorperated", 2], ["incoroporated", 2]], increase: [["increate", 5], ["increse", 4], ["inscrease", 4], ["increas", 2]], incrementing: [["incremeting", 24]], indefinitely: [["indefinitly", 4], ["indefinately", 4], ["indefintely", 4], ["undefinitelly", 3]], indent: [["ident", 6], ["indend", 3]], indentation: [["identation", 15], ["indenation", 5], ["indention", 4], ["indendation", 3]], independent: [["independant", 48], ["independend", 5], ["indepedent", 4], ["indipendent", 3], ["indepentent", 3]], independently: [["idependently", 11], ["indepedently", 8], ["indepdently", 6], ["independetly", 4], ["independantly", 4]], indicate: [["indiciate", 5], ["indecate", 2], ["indiate", 2], ["inidicate", 2]], indicates: [["indidcates", 3], ["tindicates", 3], ["indices", 2], ["indiciates", 2], ["indicatest", 2]], indicating: [["indication", 4], ["inidicating", 2], ["indicaitng", 2]], indicative: [["indicitive", 11], ["indicitave", 2]], indices: [["indicies", 46], ["indeces", 13], ["indecies", 11], ["indexes", 2]], individual: [["invidual", 9], ["individial", 6], ["invididual", 3], ["inidividual", 3], ["indvidual", 3]], individually: [["indivudally", 3], ["individully", 2], ["invidually", 2], ["individualy", 2]], inference: [["inferrence", 4], ["infernce", 2], ["interence", 2]], inferred: [["infered", 43]], infinite: [["infinte", 9], ["inifinite", 8], ["inifite", 7], ["inifinte", 5], ["infinate", 4]], info: [["inof", 3], ["infor", 2], ["inf", 2], ["infot", 2], ["onfo", 2]], information: [["infomation", 63], ["infromation", 14], ["infomration", 12], ["inforamtion", 11], ["informatio", 10]], informs: [["infroms", 8]], infrastructure: [["infrastucture", 7], ["infrastrucutre", 4], ["infrastructe", 4], ["infrastructire", 4], ["intrastructure", 3]], inherit: [["inhereit", 3], ["inherite", 3], ["enherit", 2]], inheritance: [["inheritence", 29], ["inheritnace", 2]], inheritdoc: [["inheritddoc", 6]], inherited: [["inerited", 9], ["inhereted", 4], ["inherits", 4]], inheriting: [["inheritting", 4], ["inherting", 4], ["inheritating", 2]], inherits: [["inherets", 3], ["inherites", 3]], initial: [["intial", 102], ["inital", 65], ["initiali", 3], ["intiial", 2], ["intitial", 2]], initialisation: [["intialisation", 5], ["initlialisation", 2]], initialise: [["intialise", 2], ["initlise", 2], ["initilise", 2]], initialization: [["intialization", 16], ["initilization", 14], ["initializaion", 9], ["initalization", 6], ["initializatin", 6]], initialize: [["intialize", 63], ["initalize", 31], ["initialise", 21], ["initilize", 17], ["initialze", 8]], initialized: [["intialized", 90], ["initalized", 25], ["initilized", 10], ["initialised", 8], ["initiazed", 4]], initializer: [["intializer", 13], ["initialzer", 9], ["initalizer", 6], ["initilizer", 5], ["initialiser", 2]], initializers: [["intializers", 5], ["initalizers", 3], ["iitializers", 3], ["initialisers", 2], ["initilizers", 2]], initializes: [["initalizes", 9], ["initialized", 5], ["intializes", 3], ["initialises", 2], ["initilizes", 2]], initializing: [["intializing", 12], ["initilizing", 4], ["initalizing", 3], ["initialising", 2], ["initialzing", 2]], initially: [["initally", 15], ["initialy", 10], ["intially", 5], ["inititally", 2]], initiated: [["initated", 12], ["intiated", 3]], inner: [["innner", 4], ["innter", 3], ["innder", 2]], input: [["intput", 14], ["iutput", 9], ["imput", 5], ["inpute", 3], ["inut", 2]], insensitive: [["insensitve", 8], ["insenstive", 7], ["insensative", 4], ["insenitive", 3], ["insentitive", 2]], insert: [["inseret", 4], ["instert", 3], ["inster", 2]], inserted: [["insterted", 5], ["inseted", 2]], inserting: [["insterting", 4], ["imserting", 2]], inside: [["insed", 3], ["inisde", 2], ["insde", 2], ["isnide", 2]], inspect: [["inpsect", 3], ["inspec", 3], ["insepct", 2], ["inspecti", 2]], install: [["instal", 42], ["intall", 36], ["insatll", 11], ["isntall", 9], ["insall", 8]], installation: [["installtion", 60], ["instalation", 49], ["intallation", 11], ["instllation", 9], ["installating", 9]], installations: [["instalations", 8], ["installtions", 2], ["installatios", 2]], installed: [["intalled", 25], ["instaled", 13], ["insatlled", 6], ["intsalled", 5], ["stalled", 5]], installing: [["intalling", 6], ["isntalling", 4], ["instaling", 3], ["installng", 2], ["installying", 2]], installs: [["installes", 4], ["instals", 2], ["intalls", 2]], instance: [["instnace", 39], ["instace", 32], ["intance", 25], ["isntance", 18], ["inastance", 6]], instances: [["intances", 9], ["isntances", 7], ["instaces", 6], ["dinstances", 6], ["instanes", 3]], instantiate: [["instanciate", 45], ["instatiate", 6], ["instantate", 5], ["instaniate", 3], ["insantiate", 2]], instantiated: [["instanciated", 23], ["instatiated", 3], ["instantialted", 3], ["intantiated", 2]], instantiating: [["instatiating", 11], ["instanciating", 4]], instantiation: [["instanciation", 13], ["instanatiation", 8], ["instatiation", 5], ["instantation", 4], ["instansiation", 4]], instead: [["insted", 32], ["intead", 26], ["isntead", 12], ["instaed", 9], ["instad", 8]], institutes: [["institutues", 7]], institution: [["instituion", 2], ["instution", 2], ["instition", 2]], instruction: [["instrution", 5], ["intruction", 4], ["instuction", 3], ["intructions", 2], ["instrunction", 2]], instructions: [["intructions", 25], ["instrucitons", 10], ["instuctions", 9], ["intrcutions", 4], ["instrutions", 3]], instrumentation: [["instrumentaiton", 7], ["instrumenation", 3]], instrumentationkey: [["insrumentationkey", 6]], insufficient: [["insufficent", 4], ["insuffient", 2]], int: [["uint", 4], ["in", 2]], integer: [["interger", 14], ["intiger", 4], ["integr", 2], ["integet", 2], ["intege", 2]], integral: [["intergal", 4], ["interval", 2]], integrate: [["integate", 17], ["intergrate", 6], ["integreate", 3], ["integerate", 2]], integrated: [["ingegrated", 6], ["intergrated", 3]], integration: [["intergration", 39], ["integation", 6], ["intergation", 4], ["intregration", 3], ["inegration", 3]], integrity: [["integrety", 6], ["intregrity", 2], ["integritity", 2]], intelligence: [["intelliegence", 4], ["inteligence", 2]], intellisense: [["intelisense", 3], ["intellisence", 2], ["intellsense", 2]], intended: [["intented", 25], ["inteded", 21], ["indended", 8], ["intedned", 4], ["intedend", 4]], intentionally: [["intentionaly", 4], ["intentionallly", 2], ["inentionally", 2], ["intetionally", 2]], interact: [["iteract", 7], ["ineract", 2], ["interactg", 2]], interaction: [["interation", 6], ["interection", 2], ["intreaction", 2]], interactions: [["interations", 4], ["interactinos", 2]], interactive: [["interactice", 7], ["interative", 5], ["interacive", 3], ["inteactive", 2], ["interractive", 2]], interceptors: [["intercpetors", 9], ["intercepters", 4], ["intercepts", 2]], interchangeable: [["interchangable", 16]], interchangeably: [["interchangably", 11], ["interfchanbeably", 3], ["interchangibly", 2]], interested: [["intersted", 9], ["intested", 6], ["insterested", 4], ["intrested", 2], ["intertested", 2]], interesting: [["intresting", 5], ["intersting", 4], ["interesing", 3], ["insteresting", 3], ["ineteresting", 2]], interface: [["inteface", 32], ["interaface", 13], ["interace", 7], ["intefrace", 6], ["iterface", 5]], interfere: [["interfer", 11], ["interferer", 3], ["interefere", 2]], intermediary: [["intermidiery", 9]], intermediate: [["intermidiate", 10], ["indermediate", 3], ["intermedate", 3], ["intermediat", 3], ["intermeidate", 2]], internal: [["interal", 17], ["inernel", 9], ["internel", 4], ["internall", 2], ["inetrnal", 2]], internally: [["interally", 14], ["internall", 5], ["internaly", 4], ["interanlly", 3]], international: [["internatinal", 11], ["internation", 2]], interpret: [["intepret", 4], ["interprete", 4], ["iterpret", 3], ["interpet", 2], ["interprt", 2]], interpretation: [["interpreation", 2], ["intepretation", 2], ["interpetation", 2]], interpreted: [["interpretted", 15], ["intepreted", 9], ["interperted", 5], ["interpretet", 2]], interpreter: [["interpeter", 19], ["interpretor", 8], ["intepreter", 8], ["interpareter", 2]], interpreters: [["intepreters", 4], ["interpretters", 2], ["interperters", 2]], interrupt: [["interupt", 15], ["interruct", 4], ["inturupt", 2]], interrupted: [["interupted", 4], ["interruped", 3], ["interrrupted", 2]], interval: [["intervall", 14], ["inteval", 7], ["inerval", 3], ["inverval", 2], ["internval", 2]], intimezone: [["intimezome", 6]], into: [["in", 34], ["to", 18], ["int", 7], ["info", 3], ["inbto", 2]], intrinsic: [["instrinsic", 10]], introduced: [["introduces", 4], ["introced", 2], ["introducded", 2], ["introducted", 2]], introducing: [["introducinc", 12], ["introducting", 9]], introduction: [["introdution", 6], ["indroduction", 2], ["intoduction", 2], ["introdcution", 2], ["introduciton", 2]], introspection: [["instrospection", 7], ["intropsection", 2]], invalid: [["invaild", 7], ["invaid", 4], ["inavlid", 3], ["inalid", 3], ["invailid", 3]], inventory: [["invetory", 6]], invisible: [["invinsilble", 2], ["invislbe", 2], ["invisble", 2]], invocation: [["invokation", 21]], invocations: [["invokations", 12], ["inocations", 4]], invoke: [["inoke", 3], ["inovke", 3], ["revoke", 3], ["invoce", 2]], invoked: [["invokes", 5], ["ivoked", 4], ["invoiked", 2], ["inoked", 2]], invoker: [["invoke", 12], ["invoket", 2]], invokers: [["invokes", 6]], invoking: [["envoking", 5], ["invonking", 2], ["invokeing", 2]], involve: [["invovle", 6], ["invlove", 2]], involved: [["invovled", 5], ["involed", 4]], irrelevant: [["irrelavent", 4], ["irelevant", 2]], irreversible: [["irreversiable", 4], ["irreversable", 3]], isclientautotls: [["isclientauthtls", 6]], isequals: [["isiquals", 6]], isn: [["is", 4], ["ins", 2]], issingle: [["issignle", 6]], issue: [["ssue", 12], ["isue", 5], ["isssue", 5], ["isse", 4], ["issuse", 3]], issues: [["issued", 6], ["isues", 5], ["isseus", 3], ["isses", 3], ["isssues", 2]], item: [["fitem", 4], ["iterm", 2], ["tem", 2]], items: [["itmes", 6], ["tems", 3], ["itens", 3]], iterated: [["interated", 10]], iterates: [["itterates", 4], ["interates", 2]], iterating: [["itterating", 9]], iteration: [["interation", 13], ["iteraton", 3]], iterations: [["interations", 6], ["itterations", 3], ["iteraions", 2]], iterator: [["interator", 12], ["itereator", 5], ["iteartor", 4], ["iterater", 3]], its: [["is", 24], ["his", 3], ["ps", 2], ["itr", 2]], itself: [["istself", 6], ["itslef", 6], ["istelf", 3], ["itselft", 2], ["itsself", 2]], jackson: [["jackon", 4], ["jackosn", 2]], jasmine: [["jamine", 17]], java: [["jave", 3], ["jav", 2], ["jvm", 2], ["javac", 2]], javascript: [["javscript", 24], ["javascipt", 21], ["javasript", 11], ["javacript", 5], ["javasscript", 4]], jenkins: [["jenkkins", 2], ["jenskins", 2], ["jenkns", 2]], job: [["jos", 2], ["jon", 2], ["jjob", 2]], journey: [["joruney", 10]], jquery: [["jqquery", 2], ["juqery", 2], ["jquerdy", 2]], json: [["josn", 5], ["jsom", 2]], jupyter: [["jypyter", 4], ["juptyer", 3]], just: [["jsut", 14], ["juse", 5], ["jut", 3], ["jus", 3]], kbits: [["kbitps", 6]], kernel: [["kernal", 4], ["kenerl", 3], ["kenrel", 2], ["kernek", 2]], key: [["ket", 4], ["ckey", 2], ["kay", 2]], keyboard: [["keybard", 12], ["keyboad", 5], ["keybord", 4], ["keyborad", 3], ["keybooard", 2]], keys: [["kesy", 4], ["keyes", 4], ["kyes", 2], ["keya", 2]], keysdown: [["keydown", 18]], keyspace: [["keypsace", 4], ["kesypace", 2], ["keysapce", 2]], keyword: [["keywork", 9], ["keword", 3], ["kewyword", 3], ["keyworn", 2], ["keywrod", 2]], keywords: [["kewords", 4], ["keyrwords", 2]], kind: [["king", 7]], know: [["now", 24], ["konw", 9], ["known", 3], ["no", 3]], knowledge: [["knowlege", 4], ["knownledge", 3], ["knowlage", 2], ["knoledge", 2], ["knowlodge", 2]], known: [["know", 46], ["knwon", 5], ["kown", 3]], kotlin: [["kotin", 7], ["otlin", 2]], kubectl: [["kudectl", 5], ["kubctl", 4], ["kuebctl", 2], ["kuberctl", 2]], kubelet: [["kublet", 8]], kubernetes: [["kuberentes", 58], ["kubenetes", 34], ["kuberntes", 28], ["kubernets", 14], ["kuberenetes", 11]], label: [["lable", 14], ["labe", 5], ["lavel", 4], ["lablel", 3], ["labes", 2]], labeled: [["labelled", 21], ["labled", 16], ["labeld", 4]], labels: [["lables", 23], ["labes", 2]], laid: [["layed", 19]], lambda: [["lamdba", 9], ["lamba", 8], ["lamda", 7], ["lambca", 2]], language: [["langauge", 94], ["languag", 17], ["languge", 15], ["langage", 14], ["lanugage", 14]], languages: [["langauges", 44], ["lanugages", 5], ["lanaguages", 4], ["laguages", 4], ["lanuages", 3]], large: [["lage", 5], ["laarge", 2]], larger: [["large", 4], ["lager", 3], ["larget", 2], ["langer", 2], ["larges", 2]], last: [["las", 4], ["laste", 3], ["least", 2]], later: [["latter", 7]], latest: [["lastest", 85], ["lates", 8], ["last", 6], ["lateset", 3], ["latet", 2]], latitude: [["lattitude", 7], ["latitute", 4], ["latitue", 2]], latter: [["later", 50]], launch: [["lauch", 10], ["lunch", 9], ["luanch", 4], ["lanuch", 2], ["aunch", 2]], launching: [["lauching", 4], ["luanching", 4]], layer: [["alyer", 4], ["later", 4], ["laye", 2]], layout: [["layou", 4], ["layput", 2], ["loayout", 2], ["layouer", 2], ["layour", 2]], learn: [["lean", 10], ["lern", 2], ["leran", 2]], learning: [["learing", 9], ["leraning", 4], ["learnign", 2], ["elarning", 2]], least: [["lease", 10], ["last", 8], ["list", 5], ["lest", 4], ["aleast", 2]], leastconnection: [["leadconnection", 8]], leaves: [["leafs", 15], ["leafes", 3], ["leves", 2]], led: [["lead", 13]], legend: [["lengend", 6], ["leged", 2]], length: [["lenght", 119], ["lenth", 11], ["lengh", 4], ["legth", 3], ["legnth", 3]], lengths: [["lenghts", 15]], level: [["leve", 10], ["lavel", 3], ["lvel", 3], ["leveel", 2], ["levl", 2]], libraries: [["libaries", 40], ["librairies", 9], ["librarires", 4], ["libraies", 4], ["libraryes", 2]], library: [["libary", 49], ["libarary", 22], ["libray", 10], ["librairy", 8], ["lirary", 4]], license: [["licence", 51], ["lisence", 12], ["licencse", 12], ["liscense", 11], ["lincense", 10]], licensed: [["licenced", 8]], licenses: [["licences", 5], ["licesnses", 2]], licensing: [["licesning", 3], ["licencing", 3], ["licesing", 2]], life: [["live", 6], ["line", 3], ["lyfe", 3]], lifecycle: [["lifecyle", 16], ["lifeycle", 3], ["livecycle", 3]], lifetime: [["liftime", 6]], lightning: [["lightening", 6], ["ligtning", 4], ["lighting", 2]], like: [["link", 7], ["ike", 5], ["line", 5], ["liek", 3], ["live", 2]], likelihood: [["liklihood", 7], ["likelyhood", 6]], likely: [["likey", 11], ["likley", 8]], likesession: [["likesesstion", 7]], limit: [["limt", 5], ["limite", 3]], limitations: [["limitions", 3], ["limoitations", 3]], limited: [["limitted", 12], ["limitied", 8], ["limted", 3], ["limtied", 2]], limiting: [["limitting", 15]], line: [["like", 8], ["lien", 5], ["lin", 4], ["link", 4], ["lie", 3]], linear: [["lineal", 3], ["lineair", 2], ["linean", 2], ["liear", 2]], linearize: [["lineraize", 51]], linux: [["linx", 7], ["liunx", 5], ["linus", 3]], list: [["lis", 8], ["lit", 3], ["liust", 3], ["lsit", 2], ["lisp", 2]], listed: [["listes", 8], ["listen", 2]], listen: [["listed", 2], ["liste", 2], ["list", 2]], listener: [["listner", 16], ["lister", 7], ["listerner", 7], ["listenner", 3]], listeners: [["listners", 9], ["listeneres", 2], ["listenners", 2]], listening: [["listenning", 6], ["listenting", 6], ["linstening", 3], ["listing", 3]], little: [["litle", 8], ["litte", 4], ["lisstle", 3]], live: [["life", 4], ["line", 2]], load: [["laod", 13]], loaded: [["laoded", 7], ["loaders", 3], ["loded", 3], ["loadded", 2]], loader: [["laoder", 8], ["loder", 3], ["loaded", 2]], loading: [["loaidng", 6], ["laoding", 4], ["loadding", 3], ["loadin", 3], ["loadinv", 2]], local: [["lcoal", 7], ["loca", 3]], locale: [["local", 5], ["locate", 2], ["lcoale", 2]], locales: [["locles", 5], ["locals", 2]], localhost: [["locahost", 27], ["localhostt", 4], ["localhos", 3], ["loalhost", 2], ["localhsot", 2]], locally: [["localy", 18], ["lcoally", 2], ["localally", 2]], located: [["locates", 2], ["locaed", 2], ["localted", 2]], location: [["localtion", 5], ["lcoation", 3], ["loation", 3], ["ocation", 2], ["loclation", 2]], lockacquired: [["lockaquired", 6]], log: [["lo", 3], ["og", 2], ["lot", 2], ["lon", 2]], logger: [["loger", 4], ["loggor", 2]], loggerfailed: [["logerfailed", 7]], logging: [["loggin", 8], ["loging", 4], ["loggging", 4], ["loggind", 2], ["loggine", 2]], login: [["loging", 4], ["lolgin", 2]], long: [["log", 8]], longer: [["loger", 6], ["longger", 2], ["logner", 2]], longitude: [["longtitude", 5], ["longitute", 4], ["logitude", 3], ["londitude", 3], ["longitutde", 2]], look: [["loot", 8], ["loook", 2]], lookup: [["loopup", 4], ["looks", 2]], loop: [["lopp", 8], ["looop", 3], ["loot", 2]], loosely: [["loosly", 3], ["losely", 3]], lose: [["loose", 61], ["loss", 3], ["lost", 2]], loses: [["looses", 8]], losing: [["loosing", 28]], loss: [["loose", 10], ["lose", 5], ["less", 3], ["lost", 2]], machine: [["machien", 13], ["magchine", 4], ["machin", 3], ["maching", 3], ["nachine", 2]], macos: [["mwcos", 6], ["maxos", 6], ["macosx", 3]], macosx: [["macox", 9]], macro: [["marco", 3], ["marcro", 3]], made: [["make", 6], ["maked", 2]], mailing: [["mailling", 6], ["mainling", 3], ["mailng", 2]], main: [["mail", 6], ["pain", 4], ["mais", 4], ["man", 2]], maintain: [["mantain", 5], ["maintin", 3]], maintainability: [["maintenability", 5], ["maintanabilty", 2]], maintained: [["mantained", 14], ["maintaned", 10], ["maintened", 2], ["maitained", 2]], maintainer: [["mainainer", 11], ["mantainer", 2]], maintainers: [["maintaners", 20], ["maitainers", 11], ["mantainers", 7], ["maintianers", 4], ["mainatiners", 2]], maintaining: [["maintaing", 16], ["maintainng", 2], ["mantaining", 2]], maintenance: [["maintainance", 36], ["maintanance", 25], ["maintenace", 7], ["maintenamce", 5], ["maintinance", 5]], major: [["mayor", 17], ["magor", 6]], make: [["made", 9], ["makoe", 4], ["amke", 4], ["mke", 3], ["makde", 3]], makes: [["imakes", 8], ["makses", 2]], making: [["makeing", 3], ["maing", 2], ["macking", 2]], manage: [["mange", 15], ["manager", 7], ["manange", 6], ["mangage", 3], ["maange", 3]], managed: [["manged", 8], ["mananged", 4]], management: [["managment", 51], ["mangement", 6], ["manangement", 5], ["managenent", 3], ["managagment", 3]], manager: [["mananger", 14], ["manger", 8], ["manage", 7], ["managaer", 2], ["maneger", 2]], managing: [["manging", 4], ["manageing", 2]], manifest: [["manfiest", 13], ["mainfest", 3], ["maniest", 3], ["manfest", 3], ["manfist", 2]], manner: [["manor", 11], ["mannor", 2], ["matter", 2]], manual: [["manua", 5], ["manuel", 5], ["manuell", 2]], manually: [["manualy", 65], ["mannually", 7], ["manully", 7], ["maunally", 3], ["nanually", 2]], many: [["may", 11], ["manay", 3], ["manu", 3], ["amany", 3], ["man", 2]], map: [["mapa", 10]], mappable: [["mappble", 8]], mapped: [["maped", 2], ["mappped", 2], ["mepped", 2]], mapping: [["maping", 5], ["mappping", 4], ["mpaping", 2]], march: [["match", 6]], margin: [["mmargin", 4], ["argin", 2], ["marin", 2]], markdown: [["mardown", 10], ["markdwon", 5], ["makrkdown", 2], ["markdon", 2], ["markdonw", 2]], marketplaceadapter: [["markeplaceadapter", 8]], marketprotocol: [["marketprotcol", 8]], markings: [["marknigs", 10]], master: [["mater", 5], ["mastser", 3], ["mster", 2], ["muster", 2], ["matser", 2]], match: [["much", 6], ["matche", 4], ["mach", 4], ["atch", 2], ["math", 2]], matches: [["matchs", 11], ["mathes", 6], ["mathces", 5], ["matcches", 3], ["maches", 2]], matching: [["maching", 9], ["matcing", 7], ["mathing", 6], ["matchin", 5], ["mathcing", 4]], material: [["masterial", 6], ["materil", 3], ["materal", 2], ["marterial", 2]], matrix: [["matirx", 6], ["matix", 2], ["matri", 2], ["matrx", 2]], max: [["min", 8], ["mex", 3], ["map", 2], ["mas", 2]], maximum: [["maxmimum", 60], ["maximun", 14], ["minimum", 13], ["maxium", 12], ["maxiumum", 12]], may: [["my", 44], ["make", 23], ["many", 16], ["maybe", 14], ["mai", 8]], mdaemon: [["mdaemo", 8]], meaningful: [["meaninful", 7], ["meaningfull", 6], ["meningful", 3], ["meaningul", 2], ["maningful", 2]], means: [["meams", 4], ["menas", 2], ["measn", 2], ["mans", 2]], meant: [["ment", 10], ["mean", 5]], measure: [["mesure", 5], ["meassure", 3], ["mesaure", 2]], measurement: [["measurment", 9], ["measurent", 2]], measurements: [["measurments", 8], ["maeasurements", 2]], mechanism: [["mechansim", 11], ["mecanism", 7], ["mechanisim", 6], ["mechnism", 4], ["meganism", 3]], mechanisms: [["echanisms", 4], ["mechanims", 2]], media: [["medeia", 2], ["edia", 2], ["mdia", 2]], member: [["memeber", 9], ["meember", 2], ["memberr", 2], ["meber", 2], ["membe", 2]], members: [["memebers", 14]], membership: [["membersip", 6], ["membershup", 6], ["memebership", 2]], memcache: [["memache", 5], ["memecache", 2]], memory: [["memmory", 14], ["memeory", 5], ["memroy", 4], ["memeroy", 4], ["memor", 3]], mentioned: [["mentionned", 13], ["mentioed", 2]], menu: [["menuu", 6], ["meny", 2]], merged: [["marged", 6], ["munged", 2]], merging: [["mergin", 3], ["mering", 2], ["mergeing", 2]], message: [["messsage", 28], ["mesage", 21], ["messge", 13], ["messgae", 9], ["mesasge", 9]], messages: [["messsages", 17], ["massages", 10], ["messagges", 9], ["messags", 6], ["messaged", 3]], messaging: [["messing", 2], ["messagaging", 2], ["mesaging", 2], ["messagaing", 2]], metadata: [["metdata", 26], ["metadadata", 21], ["metada", 15], ["metatadata", 9], ["metadat", 6]], method: [["mehtod", 25], ["methid", 13], ["metod", 10], ["methode", 10], ["mthod", 9]], methodologies: [["methodoligies", 6]], methods: [["mathods", 12], ["methos", 7], ["metods", 2], ["methids", 2], ["mthods", 2]], metrics: [["metics", 6], ["metircs", 4], ["matrices", 4], ["metrice", 2]], micro: [["macro", 8], ["micor", 4]], microsoft: [["microsft", 9], ["microsof", 4], ["micorosft", 3], ["micrsoft", 2], ["icrosoft", 2]], middleware: [["middlware", 28], ["middleare", 6], ["middelware", 6], ["middlewar", 6], ["midleware", 5]], middlewares: [["middlwares", 4], ["middewares", 2]], might: [["migth", 14], ["meight", 8], ["migh", 4], ["mihght", 4], ["migt", 2]], migrations: [["bigrations", 3], ["migraitons", 2], ["mirgrations", 2]], milliseconds: [["miliseconds", 42]], mimic: [["mimick", 6]], mimics: [["mimicks", 6]], minified: [["minifed", 6], ["minfied", 3]], minifiers: [["minifers", 13]], minikube: [["minkube", 5], ["minikibe", 3], ["miniube", 2], ["minikue", 2]], minimal: [["mininal", 15], ["minmal", 12], ["mimimal", 6], ["minial", 5], ["minimial", 2]], minimize: [["minimze", 6], ["minize", 6], ["minmize", 2]], minimum: [["minumum", 30], ["mininum", 19], ["minium", 13], ["minimun", 10], ["miniumum", 5]], minimumsize: [["mimimumsize", 13]], minimumzoomscale: [["mimimumzoomscale", 14]], miniupnpc: [["miinupnpc", 59]], minor: [["major", 4], ["minot", 2]], minquotaperiod: [["minquotaperod", 6]], minute: [["minut", 10], ["mintue", 4], ["minutte", 2], ["minuut", 2]], minutes: [["minues", 3], ["minuts", 3], ["mintues", 3]], miscellaneous: [["miscelaneous", 10], ["miscellanous", 7], ["miscellanious", 6]], misconfigured: [["miconfigured", 12]], mismatch: [["missmatch", 5], ["mistatch", 2]], missing: [["mising", 16], ["messing", 4], ["mission", 3], ["missig", 3], ["misisng", 2]], mistakenly: [["mistakingly", 12]], mitigate: [["migitate", 14]], mobilenetv: [["mobilnetv", 6]], mocked: [["mockec", 6]], modal: [["nodal", 4], ["model", 2]], mode: [["more", 8], ["node", 5], ["mod", 3], ["mdoe", 2], ["model", 2]], model: [["mode", 32], ["modal", 11], ["mdoel", 6], ["modelz", 4], ["module", 4]], modeled: [["modelled", 11]], modeling: [["modelling", 8]], models: [["modles", 4], ["modelds", 3], ["modela", 2]], modern: [["mordern", 4], ["moder", 2], ["modren", 2]], modification: [["modifacation", 8], ["modifcation", 4], ["modication", 4], ["modifictaion", 2]], modifications: [["modications", 7], ["mmodifications", 2], ["modififications", 2]], modified: [["modifed", 18], ["modifyed", 4], ["mofified", 3], ["mondified", 2], ["modifierd", 2]], modify: [["modfy", 4], ["modifiy", 2], ["mofify", 2], ["modfiy", 2]], modifying: [["modifing", 5], ["modifiying", 5], ["modyfing", 3], ["modofying", 2]], modularization: [["modulization", 4], ["modularizaiton", 2]], modularly: [["modually", 10]], module: [["mudule", 6], ["modul", 5], ["mdoule", 5], ["moduel", 4], ["maodule", 3]], modules: [["moduels", 9], ["mdoules", 4], ["nodules", 4], ["moduled", 2], ["modulesz", 2]], mongodb: [["monogdb", 4], ["ongodb", 2], ["mongdb", 2]], monitor: [["moitor", 3], ["monior", 2], ["monotor", 2], ["montior", 2]], monotonic: [["monotinic", 4], ["monotomic", 2]], more: [["mor", 12], ["mode", 11], ["mroe", 9], ["move", 9], ["ore", 5]], most: [["must", 6], ["mostly", 5], ["msot", 4], ["more", 3], ["mose", 3]], mounted: [["mouted", 9]], move: [["mobe", 4], ["mouve", 2]], mru: [["lru", 9]], msrequesttimeout: [["msreqeusttimeout", 12]], multi: [["mutli", 20], ["mulit", 17], ["mult", 10], ["muli", 7], ["muti", 5]], multiple: [["mutliple", 58], ["mulitple", 50], ["mutiple", 38], ["muliple", 21], ["multipe", 18]], multiplied: [["multipled", 5], ["multipllied", 3], ["multiplyed", 2]], multiplier: [["multipler", 7]], multiply: [["multiple", 7], ["mulitply", 2], ["mutliply", 2]], must: [["most", 23], ["much", 13], ["msut", 7], ["muse", 6], ["mist", 6]], mutual: [["mutal", 6], ["mututal", 2]], mysql: [["msql", 4], ["myql", 2], ["mysq", 2]], name: [["nam", 7], ["nane", 6], ["anme", 6], ["mame", 6], ["naem", 5]], named: [["names", 16], ["namd", 3], ["namend", 3], ["naled", 2]], names: [["mames", 2], ["nanmes", 2], ["namaes", 2]], namespace: [["namepsace", 16], ["namesapce", 13], ["namepace", 12], ["namspace", 9], ["namesspace", 4]], namespaces: [["namepsaces", 4], ["namepaces", 4], ["namesapces", 3]], native: [["natvie", 5], ["nativeg", 4], ["nadtive", 4], ["ntive", 3], ["naive", 3]], natively: [["navitvely", 6]], natural: [["natual", 4], ["natrual", 2]], navigate: [["naviagate", 3], ["nagivate", 3], ["naviagte", 2], ["navigato", 2], ["navigage", 2]], navigation: [["naviagtion", 3], ["naivgation", 3], ["naviagation", 2], ["naviatiion", 2]], nbs: [["nbt", 6]], necessarily: [["necessarly", 11], ["neccessarily", 7], ["necesarily", 5], ["necessarilly", 3], ["neccesarily", 2]], necessary: [["neccessary", 80], ["neccesary", 32], ["necesary", 26], ["necesarry", 11], ["necssary", 9]], need: [["ned", 7], ["nedd", 4], ["neeed", 4], ["neet", 4], ["meed", 3]], needs: [["nees", 4], ["needes", 3], ["nedd", 2], ["neesd", 2], ["needed", 2]], negative: [["negtive", 6], ["negaive", 3], ["nagative", 2], ["negave", 2]], negotiation: [["negotation", 6]], neither: [["niether", 15], ["either", 2]], network: [["netowrk", 16], ["nextwork", 9], ["nrtwork", 9], ["nework", 6], ["newtwork", 5]], neutron: [["neuton", 10]], new: [["now", 8], ["bew", 4], ["dnew", 4], ["ne", 3], ["mew", 3]], next: [["nex", 7], ["new", 3], ["naxt", 3], ["nest", 2], ["nxt", 2]], nginx: [["ngnix", 4], ["nginix", 2]], nightly: [["nighly", 8], ["nigtly", 3]], nightmare: [["nigthmare", 11]], nil: [["fil", 5], ["nill", 4], ["nul", 2]], node: [["noe", 4], ["note", 3], ["ndoe", 3], ["noda", 2], ["nodw", 2]], nodes: [["nods", 4], ["ndoes", 3]], nolen: [["nolan", 14]], non: [["none", 12], ["no", 2]], none: [["non", 19], ["nome", 4], ["nons", 2], ["noone", 2], ["node", 2]], nonexistent: [["nonexistant", 10]], nor: [["not", 10], ["or", 7]], normal: [["nomral", 3], ["norma", 3], ["noral", 2], ["normale", 2]], normalization: [["nomralization", 6], ["normalzation", 3]], normally: [["normal", 5], ["normall", 2], ["normaly", 2]], not: [["no", 171], ["now", 29], ["nto", 24], ["note", 21], ["non", 9]], notation: [["notatition", 3], ["notiation", 3], ["notaion", 2]], note: [["not", 96], ["node", 15], ["nnote", 2]], notfound: [["nofound", 21], ["notfoud", 2]], nothing: [["noting", 3], ["nothign", 3], ["noing", 2]], noticeable: [["noticable", 20], ["noticble", 2]], noticeably: [["noticably", 4], ["noticeable", 2]], notification: [["noticefication", 14], ["notifcation", 9], ["notificaiton", 8], ["notificaion", 7], ["nofication", 2]], notifications: [["notifcations", 13], ["notificatons", 4], ["notificaitons", 4], ["notifiations", 3], ["nofications", 3]], notified: [["notifed", 4], ["notificed", 3]], notify: [["nofify", 4], ["notifiy", 3], ["otify", 2]], notimplementederror: [["notimplmentederror", 4], ["notimpelentederror", 2]], now: [["not", 73], ["no", 46], ["know", 17], ["new", 8], ["nor", 6]], npm: [["npn", 3], ["nvm", 2], ["apm", 2], ["nmp", 2]], nresult: [["nbresult", 68]], null: [["nul", 18], ["mull", 3]], number: [["numer", 25], ["nubmer", 13], ["nuber", 8], ["numbe", 7], ["numner", 6]], numbers: [["nubmers", 4], ["numberes", 4]], numeric: [["numberic", 20], ["nummeric", 5]], object: [["obejct", 23], ["objet", 19], ["obeject", 14], ["obect", 11], ["oject", 9]], objective: [["objetive", 4], ["objectve", 4], ["objectice", 2], ["objevctive", 2]], objects: [["objecs", 14], ["objets", 11], ["obects", 5], ["objetcs", 4], ["obejcts", 3]], observation: [["obsercation", 6], ["observaion", 2], ["observaiton", 2]], obtain: [["optain", 4], ["obstain", 2], ["oytain", 2]], occasion: [["occassion", 5], ["occaison", 2]], occasionally: [["occassionally", 21], ["ocassionally", 7], ["occassinally", 4], ["ocasionally", 4], ["occaisionally", 2]], occur: [["occure", 6], ["occurr", 5], ["ocurr", 5], ["ocur", 4], ["occurre", 4]], occurred: [["occured", 614], ["ocurred", 17], ["ocured", 6], ["occoured", 2], ["accured", 2]], occurrence: [["occurence", 86], ["occurance", 22]], occurrences: [["occurences", 88], ["occurrances", 29], ["occurances", 15], ["occurrencs", 2]], occurring: [["occuring", 67]], occurs: [["occurrs", 16], ["occures", 10], ["occuers", 5], ["occour", 4], ["ocurrs", 3]], ocelot: [["ocleot", 6]], off: [["of", 57], ["on", 5]], official: [["offical", 73], ["officical", 4], ["oficial", 3], ["officiel", 2]], officially: [["officialy", 13], ["offically", 4], ["official", 2]], offset: [["offest", 7], ["offseta", 3], ["offfset", 2]], often: [["ofter", 10], ["ofen", 4], ["oftem", 2]], oktetovolumename: [["oktetovolumname", 27]], older: [["order", 7], ["oldeer", 4]], omit: [["ommit", 13]], omitted: [["ommitted", 48], ["ommited", 34], ["omited", 11]], omitting: [["ommiting", 4], ["omiting", 4], ["ommitting", 2], ["emitting", 2]], onbuild: [["onbuid", 6]], once: [["one", 27], ["ones", 4]], one: [["on", 134], ["once", 40], ["the", 4], ["of", 3], ["none", 3]], only: [["ony", 20], ["onyl", 8], ["onl", 6], ["onlly", 5], ["on", 5]], onto: [["on", 9]], opacity: [["opactiy", 6], ["opcity", 2]], open: [["oper", 2], ["ppen", 2], ["opne", 2], ["opem", 2], ["oepn", 2]], opened: [["openend", 6], ["opned", 4], ["opended", 3], ["openned", 3], ["opend", 2]], opening: [["openning", 10], ["openeing", 3]], openstack: [["openstaci", 8]], opentransactioninfo: [["opemtransactioninfo", 6]], operating: [["operation", 4], ["perating", 4], ["oprating", 4], ["operatoring", 3], ["operationg", 3]], operation: [["opration", 18], ["opreation", 9], ["opertion", 7], ["opeartion", 7], ["openration", 3]], operations: [["opertaions", 8], ["opertions", 7], ["opearations", 4], ["opreations", 4], ["operatations", 3]], operator: [["opertor", 4], ["opeator", 3], ["opeartor", 2], ["opeerator", 2]], opinionated: [["opiniated", 5], ["opionated", 4], ["opinonated", 3], ["opinioned", 2]], opportunity: [["oportunity", 9], ["opporunity", 5], ["oppurtunity", 5], ["oppotunity", 3], ["oppourtunity", 2]], optimistic: [["optimisic", 2], ["optimsitic", 2], ["optimisitc", 2], ["optiistic", 2]], optimization: [["optimizaton", 39], ["optimzation", 11], ["optimisation", 6], ["optimiation", 5], ["optmization", 3]], optimizations: [["optimisations", 4], ["optimations", 2], ["optimzations", 2]], optimize: [["optimise", 4], ["optimzie", 3], ["optimizer", 2]], optimized: [["optimised", 4], ["optmized", 3], ["optomized", 2]], option: [["opiton", 5], ["optoin", 4], ["optin", 3], ["otion", 3], ["optino", 2]], optional: [["optionnal", 27], ["optinal", 19], ["optiona", 10], ["option", 8], ["options", 4]], optionally: [["optionaly", 33], ["optinally", 21], ["optionnaly", 8], ["optionall", 7], ["optionallly", 3]], options: [["optiosn", 7], ["optons", 6], ["optins", 5], ["otpions", 5], ["optoins", 4]], order: [["oder", 24], ["other", 5], ["otder", 4], ["prder", 3], ["orer", 2]], organization: [["organisation", 6], ["organziation", 3], ["organizaiton", 3], ["organizaion", 3], ["organiozation", 2]], origin: [["orgin", 9], ["orign", 2]], original: [["orginal", 49], ["orignal", 21], ["origin", 5], ["origianl", 4], ["originl", 4]], originally: [["orginally", 6], ["original", 6], ["originaly", 3], ["originially", 3], ["orignally", 2]], other: [["ohter", 6], ["othe", 6], ["another", 6], ["over", 4], ["oher", 4]], otherwise: [["othewise", 12], ["otherise", 9], ["oherwise", 8], ["otherwhise", 5], ["otheriwse", 3]], our: [["out", 77], ["or", 20], ["your", 3], ["oru", 2]], ourselves: [["outselves", 5], ["ourselfs", 2], ["oursevles", 2]], out: [["our", 33], ["oout", 8], ["ouf", 8], ["ou", 6], ["oit", 2]], output: [["ouput", 104], ["ouptut", 22], ["outout", 10], ["outptu", 5], ["outuput", 3]], outputpluginxml: [["ouputpluginxml", 9]], outputs: [["ouputs", 29], ["ouptuts", 3], ["outpus", 3], ["outputes", 2]], outputted: [["outputed", 7]], outputting: [["outputing", 14]], outside: [["outsite", 4], ["outisde", 3]], outstanding: [["oustanding", 6]], overall: [["overal", 7]], overflow: [["oveflow", 6], ["overlow", 4], ["overlfow", 3]], overrading: [["overrding", 16]], overridden: [["overriden", 488], ["overidden", 10], ["overrided", 7], ["overridded", 4], ["overritten", 2]], override: [["overide", 36], ["overrride", 6], ["ovverride", 5], ["overrid", 3], ["overridde", 2]], overriding: [["overridding", 18], ["overrading", 16], ["overring", 4], ["overiding", 3]], overwrite: [["overrite", 11], ["ovewrite", 5], ["overwritr", 4], ["overwite", 3], ["owerwrite", 3]], overwriteexisting: [["overrwriteexisting", 6]], overwriting: [["overwritting", 23]], overwritten: [["overwriten", 11], ["overritten", 4], ["overriten", 3], ["overwritter", 2], ["overwrited", 2]], own: [["on", 6], ["won", 6], ["onw", 3], ["our", 2]], owned: [["owened", 6]], owner: [["ower", 4], ["onwer", 2]], ownership: [["ownersip", 8]], package: [["pacakge", 72], ["packge", 22], ["pagckage", 5], ["pacakage", 4], ["packakge", 3]], packages: [["pacakges", 20], ["packges", 11], ["packaged", 4], ["pacakages", 3], ["packags", 3]], packaging: [["packaing", 3], ["packageing", 2], ["packagin", 2]], page: [["poge", 4], ["age", 2], ["pate", 2], ["pge", 2], ["pag", 2]], paginated: [["pagenated", 8]], pagination: [["paginatation", 4], ["pagenation", 2]], paid: [["payed", 6]], pairs: [["paris", 8]], palette: [["pallete", 12], ["pallette", 3], ["palate", 2]], panel: [["pane", 3], ["pannel", 2], ["panell", 2]], paragraph: [["pragraph", 4], ["parapgraph", 2]], parallel: [["parallell", 18], ["paralle", 7], ["parrallel", 7], ["parellel", 6], ["paralell", 6]], parallelism: [["parallism", 5], ["parellelism", 2]], param: [["parm", 10], ["parak", 4], ["oaram", 4], ["para", 3], ["pram", 3]], parameter: [["paramter", 154], ["paramenter", 54], ["paramater", 52], ["paremeter", 10], ["parametr", 7]], parameterize: [["paramaterize", 3], ["parametrize", 3]], parameterized: [["parametrized", 11], ["paramterized", 6], ["parametrised", 2], ["paramaterized", 2]], parameters: [["paramters", 108], ["paramaters", 70], ["paremeters", 8], ["parametes", 8], ["parameteres", 7]], params: [["parms", 6], ["paarms", 2]], parent: [["paren", 5], ["parrent", 4], ["partent", 2]], parentheses: [["parenthesis", 9], ["parantheses", 9], ["paranthesis", 4], ["arentheses", 2]], parenthesis: [["paranthesis", 4], ["parentheis", 2]], parents: [["parenst", 4], ["partents", 2]], parse: [["parase", 3], ["parser", 2], ["parce", 2], ["pase", 2]], parsed: [["parserd", 4], ["pasred", 2], ["pared", 2]], parser: [["parse", 10], ["oarser", 2]], parsers: [["pasers", 9]], partial: [["parital", 3], ["paritial", 3], ["parial", 2]], participate: [["particpate", 5], ["participant", 2], ["paricipate", 2]], particular: [["paticular", 7], ["paritcular", 4], ["particlar", 3], ["parituclar", 3], ["particual", 2]], particularly: [["particulary", 15], ["particular", 5], ["partiularly", 4], ["particlarly", 4], ["particularily", 2]], partition: [["parition", 20], ["partiton", 8], ["partion", 3]], partitions: [["paritions", 4], ["partions", 3], ["parititions", 3], ["partitons", 3]], party: [["part", 12], ["pary", 4]], pass: [["ass", 5], ["passi", 4], ["bypass", 3], ["path", 2], ["passe", 2]], passed: [["pased", 16], ["passsed", 7], ["passes", 5], ["passd", 4], ["pasased", 3]], passphrase: [["passphrass", 5], ["passhprase", 3], ["passphase", 2]], password: [["passowrd", 31], ["pasword", 12], ["passsword", 10], ["passwordg", 2], ["passwrod", 2]], patch: [["path", 15], ["batch", 2], ["match", 2], ["pach", 2]], path: [["bath", 16], ["patch", 8], ["papth", 8], ["pat", 4], ["pah", 3]], paths: [["pathes", 16], ["pahts", 2]], pattern: [["patter", 24], ["patern", 7], ["pattarn", 2]], patterns: [["patters", 14], ["pattens", 4], ["paterns", 3]], pause: [["puase", 7]], payload: [["paylaod", 3], ["patload", 2], ["paylod", 2]], peek: [["peak", 8]], pending: [["oending", 3], ["peding", 2], ["pendibg", 2]], percent: [["precent", 4], ["pourcent", 2]], percentage: [["percantage", 14], ["percentange", 3], ["precentage", 2]], perfect: [["parfect", 4], ["prefect", 3], ["perfact", 3]], perform: [["preform", 36], ["peform", 21], ["perfrom", 13], ["perfom", 8], ["perofrm", 3]], performance: [["performace", 54], ["perfomance", 35], ["peformance", 14], ["preformance", 10], ["perforamnce", 6]], performed: [["perfomed", 14], ["preformed", 7], ["perfrmed", 2]], performing: [["preforming", 3], ["perfoming", 3], ["performaing", 2]], performs: [["performes", 6], ["perfoms", 3], ["preforms", 3], ["dperforms", 2], ["peforms", 2]], period: [["poriod", 9], ["peroid", 6], ["perdiod", 3], ["preiod", 3], ["perioid", 2]], periodically: [["perodically", 7], ["periodially", 5], ["periodicaly", 2]], permanent: [["permament", 6], ["permanant", 5], ["permenant", 3], ["permenent", 3]], permanently: [["permenantly", 9], ["permanantly", 4]], permission: [["permisson", 3], ["persmission", 3], ["permision", 2], ["permissiom", 2]], permissions: [["persmissions", 10], ["permisions", 8], ["permissons", 6], ["premissions", 5], ["permisssions", 3]], permutation: [["pemutation", 4], ["permtuation", 4]], persist: [["presist", 4], ["persis", 2]], persisted: [["persistet", 2], ["persited", 2], ["peristed", 2]], persistence: [["persistance", 28], ["peristence", 3], ["persisence", 2], ["persitence", 2], ["persostance", 2]], persistent: [["persistant", 47], ["peristent", 17], ["persitent", 16], ["persisent", 4], ["presistent", 2]], persistentprerun: [["persistenprerun", 6]], perspective: [["perpsective", 4], ["persepctive", 3], ["persective", 2]], philosophy: [["philosphy", 16], ["filosophy", 3], ["philsophy", 2], ["philosopy", 2]], phrase: [["prase", 7]], physical: [["pysical", 9], ["phyical", 3], ["phyiscal", 3], ["fysical", 2], ["phyisical", 2]], physparams: [["physparms", 6]], piece: [["peice", 15], ["peiece", 6], ["peace", 5]], pieces: [["peices", 6], ["pirces", 4]], pinchable: [["pincable", 8]], pipeline: [["pipline", 21], ["pipleline", 6], ["pipeine", 6], ["pipieline", 3], ["piepeline", 3]], pipelines: [["pipelins", 3], ["pipeines", 3], ["pipeliens", 2], ["piplines", 2]], pipelining: [["pipeling", 3], ["piplining", 2], ["pipelinining", 2]], pixels: [["pixesl", 3], ["pixles", 3]], place: [["please", 3], ["placee", 2], ["plase", 2]], placeholder: [["placehoder", 12], ["palcehoder", 4], ["paceholder", 3], ["placehodler", 3]], plain: [["plan", 7], ["plaid", 2]], planned: [["planed", 6]], planning: [["planing", 7]], platform: [["platfrom", 20], ["plataform", 16], ["plaform", 11], ["platorm", 10], ["platofrm", 6]], platforms: [["plateforms", 5], ["plaforms", 4], ["plattforms", 4], ["platfomrs", 3], ["platoforms", 3]], playing: [["playling", 4], ["playig", 2]], please: [["plese", 17], ["pleas", 14], ["plase", 12], ["pleaes", 8], ["plesae", 7]], pluggable: [["plugable", 5], ["plugabble", 4]], plugin: [["zplugin", 6], ["plubin", 6], ["pluggin", 5], ["plguin", 5], ["pluging", 4]], plugins: [["pugins", 9], ["plugis", 6], ["pluggins", 4], ["plugings", 3], ["plguins", 3]], png: [["svg", 5], ["jpg", 2]], point: [["poin", 3], ["pointo", 3], ["poitn", 2], ["ponit", 2]], pointing: [["poiting", 8], ["poining", 2]], points: [["ponit", 2], ["ponts", 2], ["poitns", 2], ["poins", 2]], policies: [["polices", 5], ["pocilies", 2]], policy: [["polcy", 4], ["polciy", 2], ["poilcy", 2], ["pocliy", 2]], poll: [["pull", 7]], pollute: [["polute", 8]], polyfill: [["polyfil", 7], ["polypill", 3], ["pollyfill", 2]], polymorphic: [["polimorphic", 4], ["polymorhpic", 2]], pom: [["pomx", 6]], pool: [["poll", 5], ["pull", 2]], populate: [["popullate", 2], ["propulate", 2], ["pouplate", 2], ["pupulate", 2], ["popuplate", 2]], populated: [["populdated", 4], ["poulated", 2]], port: [["post", 6], ["pord", 3], ["prot", 3], ["por", 3], ["ourt", 2]], portrait: [["portait", 4], ["protrait", 4]], portuguese: [["portugese", 6]], position: [["postion", 42], ["positon", 11], ["possition", 4], ["posiiton", 4], ["posistion", 4]], positionlistener: [["postionlistener", 6]], positive: [["postive", 24], ["possitive", 3], ["posivite", 2], ["positiv", 2], ["positve", 2]], possibilities: [["possiblities", 10], ["possibilites", 7], ["posibilities", 4], ["posibilties", 4], ["possibilitis", 2]], possibility: [["possiblity", 19], ["possibily", 6], ["posibility", 5], ["possibillity", 2], ["possibilty", 2]], possible: [["possibile", 9], ["posible", 8], ["possbile", 8], ["possibly", 4], ["possile", 4]], possibly: [["possible", 8]], post: [["put", 5], ["psot", 2]], postfilter: [["postfiiler", 6]], postgres: [["postgresql", 4], ["postres", 3]], postgresql: [["postgressql", 8], ["postgesql", 4], ["postresql", 4], ["postrgresql", 4], ["posgresql", 4]], potentially: [["potential", 13], ["potentialy", 4], ["potenatially", 2]], powerful: [["powerfull", 17]], practical: [["pratical", 10], ["practial", 3]], practice: [["practise", 23], ["pratice", 18], ["practive", 14], ["practicea", 2]], practices: [["pratices", 4], ["practises", 3]], pragma: [["pgrama", 10], ["progma", 3], ["pragam", 2], ["paragma", 2]], pre: [["bpre", 42]], precede: [["preceed", 4], ["proceed", 3]], preceded: [["preceeded", 41]], precedence: [["precendence", 39], ["precidence", 3], ["precdence", 2], ["precedance", 2], ["presidence", 2]], precedes: [["preceeds", 6]], preceding: [["preceeding", 70]], precision: [["precission", 6], ["percision", 5], ["prrcision", 4], ["precison", 4], ["prevision", 3]], predefined: [["predifined", 10], ["predfined", 8], ["predeined", 3]], predictable: [["predicatable", 6], ["predicatble", 3]], prediction: [["prediciton", 15], ["perdiction", 2]], prefer: [["perfer", 7], ["preder", 3], ["pefer", 2]], preferable: [["preferrable", 30], ["prefereable", 6]], preferably: [["preferrably", 30]], preference: [["prefence", 5], ["perference", 4]], preferences: [["prefereneces", 2], ["perferences", 2], ["prefrences", 2]], preferred: [["prefered", 110], ["preffered", 9], ["perferred", 5], ["preferrred", 2]], prefix: [["profix", 6], ["perfix", 3], ["preffix", 3], ["prefx", 2], ["prifix", 2]], premultipliedalpha: [["premultipledalpha", 7]], preparation: [["preperation", 9], ["prepration", 2]], preparations: [["preperations", 4], ["preparatations", 2]], prepare: [["prepeare", 4], ["perpare", 2], ["preapre", 2]], prerequisite: [["prequisite", 4], ["prerequesite", 2]], prerequisites: [["prerequesites", 9], ["prerequisities", 8], ["prerequisits", 8], ["prerequsites", 7], ["prequisites", 7]], presence: [["presense", 25], ["prescence", 3]], present: [["presentat", 3], ["presnet", 3], ["presen", 3], ["preset", 2], ["precent", 2]], preserve: [["perserve", 6], ["presrve", 2]], previous: [["prevous", 8], ["previos", 6], ["previus", 5], ["prevoius", 5], ["pervious", 4]], previously: [["previosly", 7], ["perviously", 5], ["previsouly", 5], ["previouly", 3], ["preivously", 3]], primarily: [["primarly", 8], ["primary", 3], ["primiarily", 2]], primary: [["primay", 11], ["priamry", 3], ["primarily", 3], ["praimry", 2], ["primrary", 2]], primarykey: [["parimarykey", 8]], primitive: [["primitave", 11], ["primative", 10], ["primitve", 8], ["primtive", 4]], primitives: [["primatives", 12], ["primitves", 3], ["primtives", 2]], principal: [["principle", 8], ["prinicipal", 7], ["pricipal", 4], ["prinicpal", 2], ["princpal", 2]], principle: [["principal", 7], ["principe", 4], ["principl", 2], ["priciples", 2]], principles: [["principals", 5], ["prinviples", 2]], priority: [["priorty", 9], ["prority", 8], ["priortiy", 3], ["prioritiy", 2], ["prioriy", 2]], prisma: [["prisam", 3], ["prima", 3]], privacy: [["prvacy", 2], ["privact", 2], ["privary", 2], ["pirvacy", 2]], private: [["provate", 10], ["orivate", 7], ["priviate", 3], ["privatge", 2]], privilege: [["privilige", 7], ["priviledge", 7]], privileged: [["priviledged", 34], ["priviliged", 12], ["privilidged", 3], ["privilegied", 2], ["plivileged", 2]], privileges: [["priviledges", 36], ["priveleges", 12], ["priviliges", 8], ["privleges", 3], ["privilages", 3]], probabilistic: [["probablistic", 14], ["probalistic", 5]], probabilities: [["probabilites", 4], ["probablities", 3]], probability: [["probabilty", 8], ["probabiltiy", 2], ["probablity", 2], ["probabibilty", 2]], probably: [["propably", 20], ["probaby", 3], ["proably", 3], ["probaly", 2], ["probalby", 2]], problem: [["probelm", 4], ["prolem", 3]], problems: [["probles", 4], ["problmes", 2], ["problens", 2], ["propblems", 2]], procedure: [["prcedure", 9], ["proceedure", 3], ["procudure", 2]], procedures: [["proceedures", 6]], proceed: [["procede", 5], ["proceeed", 2]], proceeding: [["proceding", 7]], process: [["proccess", 23], ["proceess", 3], ["pprocess", 3], ["prcess", 3], ["proecess", 2]], processed: [["processes", 6], ["procesesed", 4], ["proceseed", 4], ["procesed", 3], ["proccesed", 3]], processes: [["processses", 3], ["processus", 3], ["proccesses", 2], ["proesses", 2]], processing: [["procesing", 12], ["procsesing", 4], ["processsing", 3], ["processesing", 2], ["proccesing", 2]], produced: [["produces", 9]], producer: [["producr", 5], ["produce", 2]], product: [["porduct", 8], ["prouct", 4], ["proudct", 3], ["produce", 2], ["prodcut", 2]], production: [["prodiction", 9], ["produciton", 6], ["productin", 5], ["gproduction", 3], ["producation", 2]], professional: [["profissional", 4], ["proffessional", 2]], proficiency: [["profeciency", 4], ["proficency", 2]], profile: [["perfile", 10], ["provile", 5], ["profil", 3], ["profle", 2], ["progile", 2]], profiles: [["profiler", 6]], program: [["programm", 14], ["progam", 4], ["rrogram", 2], ["progrma", 2], ["proram", 2]], programmatic: [["programatic", 18], ["programattic", 2]], programmatically: [["programatically", 132], ["programmaticaly", 5], ["programmically", 2], ["programmaticall", 2], ["programattically", 2]], programming: [["programing", 17], ["progamming", 3], ["proframming", 2], ["programmin", 2]], progress: [["progess", 17], ["pregress", 6], ["process", 2], ["proress", 2]], project: [["projet", 19], ["porject", 17], ["prject", 10], ["proejct", 7], ["projcet", 7]], projects: [["projets", 7], ["porjects", 3], ["proejcts", 2], ["projcets", 2], ["projmects", 2]], prometheus: [["promethues", 5], ["promtheus", 5], ["promehteus", 4], ["promethus", 3], ["promnetheus", 2]], prompt: [["promt", 8], ["propmt", 5], ["prmot", 3], ["propmpt", 2], ["promp", 2]], prompted: [["promted", 7], ["promoted", 2], ["pormpted", 2]], propagate: [["propogate", 58], ["propegate", 5], ["propage", 2], ["propgate", 2], ["propergate", 2]], propagated: [["propogated", 42], ["propgated", 2], ["propegated", 2]], propagates: [["propogates", 6], ["propagtes", 3], ["propigates", 2]], propagating: [["propogating", 7]], propagation: [["propogation", 21], ["propagtion", 9]], proper: [["propper", 12], ["property", 3], ["popper", 2]], properly: [["property", 6], ["propperly", 5], ["propery", 3], ["propertly", 3], ["qroperly", 2]], properties: [["properies", 17], ["properites", 17], ["propertes", 14], ["proeprties", 9], ["properities", 9]], property: [["propery", 24], ["proeprty", 11], ["proprety", 7], ["propety", 6], ["propertyn", 6]], propertyorder: [["propertorder", 8]], proposal: [["propsal", 15], ["poposal", 2]], proprietary: [["propietary", 4], ["propriertary", 2]], protocol: [["protocal", 23], ["protocl", 22], ["protcol", 13], ["procotol", 7], ["protocoll", 4]], prototype: [["protoype", 17], ["prototye", 4]], prototyping: [["prototying", 5], ["protyping", 2]], provenance: [["provenenace", 6], ["provence", 2]], provide: [["provice", 10], ["provider", 7], ["provid", 6], ["provie", 5], ["proivde", 4]], provided: [["provied", 18], ["provded", 10], ["provider", 9], ["provieded", 6], ["porvided", 5]], providefeedback: [["providefeeback", 9]], provider: [["provide", 12], ["provided", 4], ["provier", 2], ["proivder", 2]], providers: [["provides", 3], ["provicers", 2], ["poviders", 2]], provides: [["provies", 14], ["provdies", 11], ["providers", 7], ["provdes", 5], ["provided", 4]], providing: [["provding", 5], ["proving", 4], ["providind", 4]], provisioning: [["provisiong", 6]], provoked: [["provoced", 9]], proxy: [["proxie", 3], ["progx", 2], ["procy", 2], ["froxy", 2], ["porxy", 2]], pseudo: [["psuedo", 59], ["psudo", 6], ["pesudo", 4], ["pseduo", 4]], ptyslave: [["ptyslace", 18]], public: [["pubic", 12], ["pubilc", 10], ["publick", 5], ["pulic", 4], ["publix", 4]], publicly: [["publically", 50], ["publicaly", 2]], publish: [["pubish", 8], ["pulish", 5], ["publush", 4], ["publis", 4], ["publich", 3]], published: [["pubished", 3], ["pulished", 3], ["plublished", 2]], publishing: [["publising", 17], ["pusblishing", 16]], punctuation: [["ponctuation", 5], ["puctuation", 2]], purchase: [["purhcase", 6], ["pruchase", 2]], purpose: [["pupose", 3], ["puspose", 3], ["purpouse", 3], ["perpose", 2], ["pursose", 2]], put: [["push", 2], ["but", 2], ["putt", 2]], pxebcflushstationip: [["pxebcflushstaionip", 6]], python: [["pyhton", 19], ["pyton", 9], ["pythong", 7], ["pytohn", 4], ["pythn", 3]], qbittorrent: [["qbittorent", 49], ["qbitorrent", 2]], qingcloud: [["qingclound", 6]], qualified: [["qualifed", 4], ["qualitifed", 4], ["qualfied", 2]], quantities: [["quantites", 8]], quantum: [["qunatum", 4], ["quntum", 2]], quarterly: [["quaterly", 8], ["quartery", 2]], queries: [["quiries", 6], ["quries", 4], ["queryies", 3], ["queres", 2], ["qsueries", 2]], query: [["quuery", 6], ["qurey", 3], ["qeury", 3], ["quey", 3], ["qury", 3]], querying: [["quering", 11], ["queriying", 2]], question: [["qeustion", 5], ["quesiton", 4], ["qustions", 3], ["qustion", 2]], questions: [["questons", 2], ["quetions", 2], ["questsions", 2], ["guestions", 2], ["quesitons", 2]], queue: [["que", 5], ["qeuue", 4], ["queu", 3], ["qeue", 2], ["quue", 2]], queuing: [["queueing", 5], ["queing", 2]], quickly: [["quicky", 3], ["quicly", 3], ["quckly", 2]], quickstart: [["quickstrat", 4], ["quicstart", 2]], quiet: [["quite", 12]], quite: [["quiet", 5], ["quit", 3]], quot: [["lquot", 4], ["rquot", 4]], rabbitmq: [["rabitmq", 8], ["rabbbitmq", 4], ["rabbimq", 2]], rails: [["dails", 2], ["rais", 2], ["raills", 2]], raised: [["raises", 3], ["rasied", 3], ["rased", 2]], ramda: [["rambda", 14]], ran: [["run", 3], ["runs", 3], ["an", 2]], random: [["randome", 3], ["randrom", 2], ["ranndom", 2]], range: [["tange", 8], ["rang", 4]], raspberry: [["raspberri", 4], ["raspbbery", 2], ["raspbery", 2], ["rapberry", 2]], ratio: [["ration", 10]], rawtransaction: [["rawtranscation", 25]], reachability: [["reachablily", 4], ["reachibility", 2]], reachable: [["reacable", 4], ["reacheable", 4]], reached: [["reaced", 4], ["reaached", 3]], react: [["rect", 10], ["reacte", 6], ["reac", 3], ["ract", 3], ["eact", 3]], read: [["red", 8], ["ready", 7], ["reed", 6], ["ead", 2], ["reead", 2]], readability: [["readbility", 3], ["redability", 2], ["readablity", 2]], readable: [["readble", 44], ["readabla", 9], ["redable", 7], ["readbale", 4], ["reaable", 4]], readme: [["reamde", 5], ["reamdme", 2]], ready: [["dready", 9], ["read", 9], ["redy", 4], ["reday", 2]], really: [["realy", 17]], reason: [["reson", 6], ["reasonm", 2], ["reasion", 2]], reasonable: [["resonable", 9], ["reasonble", 3]], reasonably: [["reasonable", 3], ["reasonbly", 2], ["resonablly", 2]], reasons: [["reaons", 4], ["resons", 2]], recaptcha: [["recatpcha", 6]], receive: [["recieve", 180], ["receieve", 10], ["receiver", 6], ["recive", 5], ["reveice", 2]], received: [["recieved", 166], ["receieved", 9], ["recived", 7], ["recevied", 3], ["reveived", 3]], receiver: [["reciever", 47], ["received", 3], ["recevier", 2], ["receiever", 2]], receives: [["recieves", 60], ["receves", 4], ["received", 4], ["recives", 2]], receiving: [["recieving", 41], ["receving", 6], ["receiveing", 4], ["reciving", 4]], recent: [["rencent", 4], ["recient", 2]], recipes: [["recipies", 8], ["receipes", 4]], recipient: [["recepient", 5], ["receipient", 3], ["recpient", 2]], recipients: [["recpients", 4], ["recipents", 2], ["receipients", 2]], recognize: [["recongnize", 2], ["recognise", 2], ["recoginize", 2]], recognized: [["recoginzed", 3], ["recongized", 3], ["recognised", 2], ["regognized", 2]], recognizers: [["recogizers", 6]], recommend: [["recomend", 27], ["recommand", 23], ["reccomend", 19], ["reccommend", 14], ["recomment", 13]], recommendation: [["recomendation", 18], ["recommandation", 6], ["recommedation", 3], ["reccomendation", 2]], recommended: [["recommanded", 45], ["recomended", 33], ["reccomended", 27], ["reccommended", 24], ["recommened", 20]], reconciliation: [["reconciliantion", 3], ["reconcilation", 3]], record: [["recort", 5], ["recored", 4], ["recrod", 3], ["recode", 2], ["reord", 2]], recovers: [["recoveres", 30]], recovery: [["recover", 18]], rectangle: [["rectange", 10], ["rectangel", 2]], recurrent: [["reccurent", 11]], recurse: [["resurse", 3], ["recuse", 3], ["recursive", 2], ["recure", 2]], recursion: [["recusion", 8], ["recustion", 2]], recursive: [["recusive", 5], ["recurisve", 3], ["recurisive", 2], ["recurseive", 2]], recursively: [["recusively", 11], ["recursivly", 6], ["recusrively", 4], ["recrusively", 4], ["recursviely", 3]], redefinition: [["redfinition", 4], ["redifinition", 2]], redirect: [["redirec", 7]], redirects: [["rediects", 6]], redis: [["resdis", 9], ["redist", 2]], reduce: [["recude", 33]], redundant: [["reduntant", 6], ["redudant", 5], ["redundent", 4], ["redunant", 2], ["redundance", 2]], refer: [["refere", 7], ["reffer", 3], ["refeer", 2]], reference: [["refernce", 32], ["refrence", 15], ["referece", 12], ["referenece", 12], ["referance", 11]], referenced: [["references", 8], ["referened", 2]], references: [["refrences", 7], ["refernces", 4], ["refereneces", 3], ["refences", 3], ["referneces", 3]], referencing: [["referencin", 3], ["referening", 3]], referred: [["refered", 33], ["referrred", 5], ["reffered", 3], ["eferred", 2]], referrer: [["referer", 21]], referring: [["refering", 37]], reflect: [["reclect", 3], ["feflect", 2], ["relect", 2]], refresh: [["refreh", 4], ["reflesh", 4], ["refesh", 2]], regardless: [["reguardless", 4], ["regarless", 3], ["regarldess", 2], ["irregardless", 2]], region: [["reagion", 6], ["regition", 4], ["regiom", 2]], register: [["regsiter", 12], ["resgister", 5], ["regiser", 5], ["regiter", 4], ["rgister", 3]], registered: [["registerd", 17], ["registred", 14], ["registed", 11], ["reigstered", 9], ["registereed", 3]], registerresponse: [["resgisterresponse", 6]], registers: [["registeres", 8], ["retisters", 2], ["regisers", 2]], registration: [["registeration", 6], ["registation", 6], ["regsitration", 6], ["retistration", 3], ["regstration", 2]], registries: [["regsitries", 6], ["registies", 3], ["registires", 2]], registry: [["registery", 25], ["regsitry", 2], ["regisrty", 2], ["regisytry", 2], ["reigstry", 2]], regression: [["repgrssion", 2], ["regresson", 2], ["regresison", 2]], regular: [["reqular", 6], ["regualar", 5], ["regural", 5], ["regualr", 2], ["regurlar", 2]], regularly: [["regularily", 4], ["regulary", 3], ["reguarly", 3], ["regular", 2]], rejected: [["rejcted", 6]], related: [["releated", 21], ["realted", 5]], relationship: [["relatinoship", 5], ["relashionship", 5], ["relationshp", 2]], relative: [["realtive", 3], ["realive", 3], ["reletive", 3], ["relaitve", 2], ["relavtive", 2]], release: [["relase", 42], ["realease", 10], ["relese", 7], ["realese", 4], ["lease", 2]], released: [["relased", 6], ["releases", 3], ["resleased", 2], ["eleased", 2], ["releasd", 2]], releases: [["relases", 8], ["realeases", 3]], relevant: [["relevent", 22], ["relavent", 13], ["revelant", 6], ["relavant", 4], ["relvent", 2]], reliability: [["reliablity", 10], ["relability", 2]], rely: [["relay", 4], ["reply", 2]], remainder: [["reminder", 11], ["remained", 2]], remaining: [["remaing", 8], ["remainging", 5], ["reamining", 3], ["remaning", 2], ["remainin", 2]], remember: [["remeber", 23], ["rememeber", 3], ["rememmber", 3], ["rember", 2], ["rememver", 2]], remote: [["remove", 23], ["remore", 2], ["emote", 2]], remove: [["remote", 12], ["reove", 6], ["remov", 4], ["remve", 3], ["remive", 3]], removed: [["removes", 2], ["remved", 2], ["rmoved", 2]], render: [["redner", 3], ["rener", 2], ["ender", 2]], rendered: [["renderered", 16], ["renderer", 3], ["rebdered", 2], ["renderd", 2], ["renderded", 2]], rendering: [["rending", 4], ["rendenring", 2], ["renderering", 2], ["rendereding", 2], ["rendereing", 2]], renders: [["renderes", 5], ["rendres", 2]], repetitions: [["repitions", 6], ["repititions", 3]], repetitive: [["repetative", 6], ["repeditive", 4], ["reprtative", 2], ["repetitve", 2], ["repetivite", 2]], replace: [["relace", 17], ["replcae", 3], ["reaplce", 3], ["epalce", 2], ["repalce", 2]], replaceable: [["replacable", 8]], replaced: [["replaces", 6]], replacement: [["replacememt", 17], ["remplacement", 10], ["replacment", 9]], replication: [["repliation", 4], ["repliaction", 4], ["replicaiton", 2], ["replciation", 2]], repo: [["reop", 3], ["repro", 3], ["repor", 2]], reported: [["reporeted", 6]], repositories: [["respositories", 7], ["repostories", 4], ["repositorys", 3], ["repositoreis", 3], ["repoistories", 3]], repository: [["respository", 54], ["ropository", 34], ["repoistory", 11], ["repostiory", 10], ["repositry", 9]], represent: [["reprsent", 3], ["reperesent", 2], ["represen", 2], ["respresent", 2]], representation: [["represenation", 27], ["respresentation", 7], ["represention", 7], ["representaion", 7], ["representaiton", 4]], represented: [["represnted", 3], ["reppresented", 3], ["representet", 2], ["representd", 2]], representing: [["represeting", 10], ["represnting", 5], ["represetning", 5], ["representating", 4], ["repesenting", 2]], represents: [["respresents", 6], ["represnts", 5], ["represets", 4], ["repesents", 4], ["repersents", 2]], reproduce: [["repoduce", 2], ["reroduce", 2], ["reproduct", 2]], reproducible: [["reproducable", 14], ["reproducibile", 2]], request: [["requst", 17], ["reqeust", 16], ["reuqest", 13], ["reqest", 11], ["reques", 11]], requested: [["requsted", 3], ["requestd", 2], ["requeted", 2]], requests: [["reqeusts", 25], ["requets", 13], ["reuqests", 10], ["requrests", 5], ["reqests", 4]], require: [["requre", 5], ["requrie", 5], ["requite", 5], ["lrequire", 3], ["reuqire", 3]], required: [["requried", 37], ["requiered", 19], ["requires", 17], ["requred", 12], ["requied", 10]], requirement: [["requirment", 5], ["requriement", 2]], requirements: [["requirments", 17], ["requrements", 4], ["requiremets", 2], ["requiremenets", 2], ["requirementds", 2]], requires: [["requries", 21], ["required", 14], ["requies", 5], ["requres", 4], ["requiers", 4]], requisite: [["requisitie", 6], ["requesits", 2]], resetting: [["reseting", 20]], resizable: [["resizabel", 3], ["resizeble", 2], ["resizeable", 2]], resize: [["reize", 3], ["reisze", 2], ["reeize", 2]], resolution: [["resoultion", 6], ["resoltion", 4], ["resultion", 3], ["resolutin", 2], ["resoluton", 2]], resolvable: [["resolveable", 11]], resolve: [["resovle", 4], ["resolove", 3], ["resolver", 2]], resolved: [["resovled", 6], ["resoleved", 2], ["revolved", 2]], resource: [["resouce", 33], ["ressource", 28], ["resoruce", 20], ["resoure", 6], ["recource", 5]], resourcegroup: [["resouregroup", 6]], resources: [["ressources", 95], ["resouces", 19], ["resrouces", 10], ["resoures", 6], ["reources", 2]], respectively: [["respecitvely", 15], ["respectivly", 7], ["repectively", 4], ["respecively", 3], ["repsectively", 3]], respond: [["repsond", 4], ["response", 4], ["responsd", 3], ["responde", 2], ["respons", 2]], response: [["reponse", 121], ["repsonse", 35], ["resposne", 21], ["responce", 18], ["respone", 10]], responses: [["reponses", 10], ["repsonses", 3], ["resposes", 2], ["resonses", 2], ["resposnes", 2]], responsibility: [["responsability", 17], ["responsiblity", 6], ["reponsibility", 5], ["resposibility", 3]], responsible: [["responsable", 15], ["reponsible", 14], ["resposible", 11], ["respondible", 7], ["repsonsible", 6]], responsive: [["reponsive", 3], ["responsve", 3], ["repsonsive", 2]], responsiveproptype: [["resonsiveproptype", 8]], rest: [["reset", 7], ["read", 3], ["reast", 2], ["resr", 2]], restart: [["retart", 8], ["restat", 5], ["resart", 2]], restore: [["retore", 10], ["resetore", 4], ["restor", 3], ["restoreas", 3], ["resore", 3]], restrict: [["restric", 6], ["retrict", 6]], restrictions: [["restirctions", 5], ["restictions", 2]], result: [["resut", 11], ["reslut", 5], ["reuslt", 3], ["resullt", 3], ["resul", 2]], results: [["restuls", 7], ["resuls", 3], ["reults", 3], ["resutls", 3], ["tesults", 2]], retries: [["retris", 4], ["retrys", 2]], retrieval: [["retrival", 5], ["retreival", 3], ["retieval", 2]], retrieve: [["retreive", 109], ["retrive", 80], ["retieve", 7], ["retireve", 6], ["retriev", 3]], retrieved: [["retreived", 43], ["retrived", 29], ["retireved", 3], ["retieved", 2], ["reteived", 2]], retrieves: [["retreives", 37], ["retrives", 26], ["retrieved", 2], ["retrievies", 2]], retrieving: [["retreiving", 22], ["retriving", 11], ["retieving", 2]], return: [["retrun", 26], ["retun", 16], ["reutrn", 12], ["returne", 5], ["retuen", 5]], returned: [["retuned", 9], ["returns", 5], ["returend", 5], ["retured", 4], ["returnd", 4]], returning: [["returing", 6], ["retuning", 5], ["retruning", 5]], returns: [["retuns", 42], ["retruns", 31], ["returs", 25], ["returnes", 11], ["retunrs", 11]], reusable: [["resuable", 20], ["reuseable", 14], ["reuable", 2]], reuse: [["resuse", 7]], reused: [["resused", 9]], reverse: [["reserve", 7]], revision: [["revsion", 4], ["revison", 3], ["revisision", 2]], revisions: [["revisons", 3], ["revisiions", 3]], revocable: [["recovable", 6]], revocation: [["revokation", 7]], rewritten: [["rewriten", 6]], right: [["rigth", 10], ["rigt", 6], ["righ", 5], ["rignt", 2], ["rig", 2]], robolectric: [["roboelectric", 8], ["roboletric", 2]], role: [["roll", 3], ["rule", 3]], root: [["roon", 4], ["rood", 3], ["rot", 3], ["rool", 3], ["roo", 2]], roundtrip: [["roundtrop", 2], ["rountrip", 2], ["roundrip", 2]], route: [["router", 7], ["rout", 3]], router: [["roter", 3], ["route", 2], ["rooter", 2], ["routeri", 2]], routes: [["routs", 17], ["router", 6], ["rotues", 2], ["roles", 2]], routines: [["rountines", 3], ["rutines", 3]], rpc: [["prc", 6], ["rrpc", 6], ["rp", 3]], rsync: [["rysnc", 8]], rummage: [["rumamge", 14]], run: [["ran", 51], ["un", 11], ["tun", 9], ["fun", 7], ["runn", 5]], runner: [["runenr", 4], ["runnger", 3], ["runnner", 2]], running: [["runing", 58], ["runnning", 54], ["runnig", 20], ["runnign", 9], ["runnin", 4]], runningaddresses: [["runningaddresess", 6]], runtime: [["runting", 3], ["runetime", 3], ["tuntime", 3], ["rutime", 3], ["runtiem", 2]], safe: [["save", 50], ["unsafe", 3], ["sage", 2]], safely: [["savely", 6], ["safety", 2]], safety: [["saftey", 5], ["safty", 3], ["safery", 2]], salesforce: [["salseforce", 12], ["saleforce", 2]], same: [["save", 6], ["sane", 5], ["smae", 3], ["some", 3], ["sme", 3]], sample: [["smaple", 4], ["sampel", 3], ["sampe", 3], ["samle", 2], ["example", 2]], sandbox: [["sanbox", 19]], satisfied: [["satisified", 12], ["satisifed", 9], ["satified", 3]], satisfies: [["satifies", 5], ["statisfies", 3]], satisfy: [["satisify", 12], ["satify", 5], ["statisfy", 3], ["satsify", 2]], satisfying: [["satisfing", 6]], save: [["safe", 14], ["saven", 6], ["sace", 2]], saving: [["saveing", 12]], scalability: [["scalibility", 3], ["scaleability", 2], ["scalabilty", 2]], scalar: [["scaler", 2], ["sclar", 2], ["scarar", 2]], scenario: [["scenerio", 7], ["scenarion", 5], ["scneario", 4], ["scenaqrio", 3], ["scenorio", 3]], scenarios: [["scenerios", 4], ["scenarions", 2], ["scenrios", 2], ["senarios", 2], ["scenarious", 2]], schedule: [["shedule", 4], ["scheduler", 4]], scheduler: [["schedulder", 2], ["schedulre", 2], ["schedulrer", 2], ["sceduler", 2]], scheduling: [["scheduing", 4], ["sheduling", 2], ["schedulling", 2]], schema: [["schama", 14], ["schem", 5], ["shema", 4], ["shcema", 4], ["schmea", 2]], scheme: [["schema", 14], ["scheam", 5], ["schem", 3], ["sheme", 2], ["schemd", 2]], scrape: [["scrap", 14]], scraping: [["scrapping", 11]], scratch: [["scractch", 2], ["sratch", 2], ["sctrach", 2]], script: [["scrip", 13], ["sript", 10], ["scirpt", 8], ["scipt", 7], ["sciprt", 6]], scripts: [["scrips", 9], ["scipts", 3]], scroll: [["scoll", 10]], seamless: [["seemless", 8]], seamlessly: [["seemlessly", 13], ["seamlessy", 2]], search: [["seach", 23], ["serach", 9], ["searh", 6], ["scearch", 3], ["seatch", 3]], searches: [["searchs", 11], ["seaches", 2]], second: [["secound", 5], ["sencond", 4], ["secind", 3], ["secend", 3], ["scond", 2]], secondary: [["seconday", 6], ["secondady", 4], ["secundary", 3], ["seocondary", 2]], seconds: [["secondes", 3], ["sencond", 2], ["secons", 2], ["senconds", 2]], secret: [["sercret", 4], ["secrete", 3], ["secert", 3], ["secet", 2]], section: [["seciton", 12], ["secion", 9], ["setion", 3], ["sectino", 2], ["secton", 2]], security: [["secuirty", 11], ["secutity", 10], ["sercurity", 6], ["secuity", 3], ["secirity", 3]], see: [["se", 28], ["seee", 7], ["wee", 3], ["we", 2]], seen: [["see", 5], ["sees", 2]], segment: [["segement", 19]], segments: [["segements", 5], ["segmends", 2], ["segemnts", 2]], select: [["selct", 3], ["selet", 3], ["selec", 3], ["sekect", 2], ["elect", 2]], selected: [["selector", 3], ["seelcted", 2], ["selcted", 2], ["seleected", 2]], selection: [["seleciton", 4], ["seletion", 3], ["selction", 2]], selector: [["seletor", 3], ["selctor", 3], ["selcetor", 2], ["selelctor", 2], ["seelctor", 2]], self: [["seld", 5], ["slef", 3]], semantic: [["symantic", 7], ["sematic", 5], ["semantiv", 2]], semantics: [["sematics", 7], ["smeantics", 5], ["semanetics", 2], ["sementics", 2]], semaphore: [["semaphor", 3], ["sempahore", 3], ["semphore", 2]], send: [["sent", 26], ["sned", 2], ["sand", 2]], sense: [["since", 3], ["sens", 3], ["sence", 2], ["sene", 2], ["sensek", 2]], sensitive: [["sensative", 17], ["sensistive", 6], ["senstive", 4], ["sensetive", 3], ["sensitve", 2]], sent: [["send", 112], ["set", 4]], sentence: [["sentense", 10], ["sentance", 9], ["sentece", 4]], sentinel: [["sentinal", 7], ["sentienl", 4]], separate: [["seperate", 283], ["seprate", 12], ["separte", 6], ["seperated", 6], ["sepearte", 4]], separated: [["seperated", 225], ["seprated", 7], ["ceparated", 4], ["separared", 3], ["separates", 2]], separately: [["seperately", 56], ["separatly", 5], ["separatelly", 4], ["seperatly", 4], ["separatedly", 3]], separating: [["seperating", 6], ["separarting", 2], ["seprating", 2]], separation: [["seperation", 10], ["separatation", 2]], separator: [["seperator", 81], ["separater", 4], ["seprator", 2]], separators: [["seperators", 11], ["separtors", 7], ["seprators", 2]], sequence: [["squence", 19], ["seuqnece", 16], ["sequnce", 10], ["sequnece", 9], ["seqeuence", 5]], sequences: [["sequnces", 16], ["squences", 3], ["sequances", 2]], sequential: [["sequetial", 4], ["sequencial", 4]], sequentially: [["sequencially", 10]], serialization: [["serialzation", 4], ["serializtion", 4], ["serializaiton", 4], ["seralization", 3], ["serialisation", 2]], serialized: [["serialised", 37], ["serialzed", 3], ["serializer", 2], ["serilazied", 2]], serializer: [["serialize", 4], ["serialier", 3]], serve: [["server", 49]], server: [["sever", 70], ["servier", 24], ["serer", 15], ["serve", 11], ["servr", 3]], servers: [["severs", 8], ["serves", 3]], serves: [["servers", 5], ["server", 2]], service: [["serivce", 49], ["servie", 12], ["servcie", 9], ["sevice", 8], ["serice", 5]], serviceprincipal: [["serviceprincial", 6]], services: [["sevices", 9], ["serivces", 7], ["servies", 7], ["servcies", 3], ["ervices", 2]], session: [["sesssion", 19], ["sesion", 14], ["sessison", 8], ["seesion", 4], ["sesison", 2]], sessionbean: [["sessinbean", 9]], set: [["se", 5], ["net", 5], ["sett", 4], ["seet", 4], ["get", 4]], setclosewindowlevel: [["setclosewindowlebel", 8]], setschedule: [["setchedule", 10]], setter: [["getter", 8]], settimeout: [["settimout", 13]], setting: [["seting", 15], ["settting", 6], ["seeting", 3]], settings: [["setings", 17], ["settins", 14], ["setttings", 5], ["settongs", 4], ["settigs", 3]], setup: [["steup", 6], ["setupy", 5], ["seup", 3], ["set", 3], ["seutp", 3]], several: [["serveral", 23], ["seveal", 3]], severity: [["severety", 6]], shallowrenderer: [["shadowrenderer", 28]], shared: [["hared", 4], ["shareed", 3], ["shard", 2], ["sahred", 2]], shift: [["shfit", 8], ["shit", 3], ["shft", 2]], shiny: [["shinny", 8]], shortcut: [["shorcut", 5], ["shortuct", 2]], shortcuts: [["shorcuts", 7], ["shotcuts", 2]], shorter: [["shorther", 2], ["storter", 2], ["shorted", 2]], shorthand: [["shortand", 5], ["shorhand", 3], ["shortahnd", 3]], should: [["shoud", 66], ["shoudl", 37], ["shold", 23], ["shuold", 21], ["sould", 15]], shouldn: [["should", 7], ["shoudn", 4], ["shouldnn", 2], ["shouln", 2]], show: [["how", 3], ["shown", 3], ["sho", 2], ["ahow", 2], ["shoe", 2]], shown: [["show", 16], ["shonw", 4], ["showed", 3], ["shoun", 2]], sidebar: [["sidedar", 3], ["sidbar", 3], ["siebar", 2]], signal: [["singal", 6], ["signel", 2], ["sigmal", 2]], signaled: [["signalled", 4], ["sgnaled", 2]], signature: [["siganture", 6], ["signaturesa", 4], ["sugnature", 4], ["singature", 2]], signed: [["singed", 7], ["unsigned", 2], ["sighed", 2]], significant: [["signifcant", 10], ["signficant", 6], ["siginificant", 4], ["signifigant", 2], ["signigicant", 2]], signup: [["sugnup", 9], ["singup", 2], ["sigup", 2]], silent: [["silient", 6], ["slient", 5]], similar: [["similiar", 47], ["simlar", 13], ["simliar", 8], ["simialr", 6], ["simular", 5]], similarity: [["similiarity", 4], ["simimlarity", 2]], similarly: [["similarily", 14], ["similary", 10], ["similiarly", 3], ["simarly", 3], ["similar", 2]], simple: [["simply", 24], ["simle", 3], ["sample", 3], ["simpe", 2], ["siple", 2]], simplest: [["simplist", 9], ["simpliest", 3], ["simples", 2]], simplicity: [["simplicty", 6], ["simplicitly", 5]], simplified: [["simplifed", 7], ["simplied", 2]], simplify: [["simply", 7], ["simplfy", 3], ["simplifly", 2]], simply: [["simple", 77], ["simplify", 5], ["simpy", 5], ["simpliy", 4], ["simplely", 3]], simultaneous: [["similtaneous", 4], ["simultanious", 2], ["simulaneous", 2], ["simulataneous", 2]], simultaneously: [["simulatenously", 8], ["simultaniously", 4], ["simulataneously", 4], ["simulatneously", 4], ["simutaneously", 3]], since: [["sine", 10], ["sicne", 9], ["sinc", 5], ["scince", 5], ["sice", 4]], single: [["signle", 42], ["singe", 19], ["sigle", 10], ["singel", 6], ["sinlge", 4]], singleton: [["singlton", 6], ["sigleton", 4], ["singleon", 2], ["singletong", 2]], singular: [["singuar", 4], ["singluar", 4], ["singlular", 3], ["sigular", 2]], sinsp: [["sisnp", 6]], site: [["side", 4], ["size", 2], ["sire", 2], ["ste", 2]], situations: [["sitations", 3], ["situtations", 2], ["situstions", 2]], size: [["side", 4], ["sie", 4], ["sixe", 4], ["szie", 2], ["sizs", 2]], skinny: [["skiny", 9]], skip: [["skipt", 3], ["kip", 3], ["skpi", 2]], skipped: [["skiped", 12]], skipping: [["skiping", 10], ["skippig", 2]], slashes: [["slashs", 4], ["slaches", 2], ["slahes", 2]], slaves: [["salves", 6]], slice: [["sice", 6], ["slide", 2]], slightly: [["slighly", 16], ["sligthly", 4], ["slighlty", 3], ["slight", 2]], slugbuilder: [["slubuilder", 12]], snapshot: [["snaphot", 9], ["snapshop", 4], ["shapshot", 4], ["snaphost", 2], ["snapshort", 2]], snippet: [["snipped", 10], ["snippit", 4]], snippets: [["snippits", 5], ["snipets", 4], ["snippts", 4]], social: [["sscial", 4], ["socia", 3]], software: [["sofware", 63], ["softare", 3], ["softwark", 2], ["sofrware", 2]], solely: [["soley", 14], ["soely", 3]], solution: [["sloution", 6], ["soluction", 2], ["soultion", 2], ["solition", 2], ["soluton", 2]], some: [["som", 10], ["same", 7], ["so", 4], ["come", 4], ["ome", 4]], something: [["somthing", 20], ["someting", 12], ["somethign", 8], ["somehting", 4], ["soemthing", 3]], sometimes: [["somtimes", 10], ["sometiems", 3], ["sometims", 2], ["somethimes", 2], ["sometines", 2]], somewhere: [["somwhere", 11], ["somewere", 2]], sonatype: [["sonartype", 11]], source: [["soruce", 29], ["souce", 28], ["soure", 10], ["sorce", 6], ["ource", 5]], space: [["soace", 3], ["apce", 2], ["spce", 2]], special: [["speial", 5], ["specia", 4], ["sepcial", 4], ["spacial", 3], ["specail", 3]], specialization: [["specialazation", 7]], specific: [["specifc", 46], ["specfic", 20], ["sepcific", 15], ["specifv", 7], ["spesific", 6]], specifically: [["specificly", 7], ["specificially", 3], ["specifcially", 2], ["spefically", 2], ["specically", 2]], specification: [["specfication", 10], ["specificaiton", 6], ["especification", 4], ["specificaton", 3], ["specifiction", 3]], specificity: [["specifity", 5], ["specificty", 3]], specified: [["specifed", 74], ["specificed", 27], ["specfied", 23], ["speficied", 21], ["spcified", 12]], specifies: [["specified", 6], ["sepcifies", 5], ["specifices", 5], ["specfies", 4], ["specificies", 4]], specify: [["specifiy", 94], ["speficy", 16], ["sepcify", 8], ["specificy", 7], ["sepecify", 6]], specifying: [["specifing", 26], ["specifiying", 21], ["specfiying", 4], ["specififying", 3], ["speccifying", 3]], speed: [["spped", 7], ["peed", 3]], spend: [["spent", 6]], spent: [["spend", 6]], split: [["spilt", 5], ["spit", 3], ["slip", 2]], spring: [["sprint", 5], ["sprnig", 2]], sqlite: [["sqllite", 8]], square: [["sqaure", 10], ["squre", 6], ["sqare", 4]], squashed: [["squshed", 12]], squawk: [["squak", 6]], stable: [["satble", 2], ["stale", 2], ["sstable", 2]], stackforge: [["stackfoge", 7]], standalone: [["standlone", 11], ["stadalone", 4], ["standalon", 3], ["standalong", 2], ["standealone", 2]], standard: [["standart", 30], ["sandard", 10], ["stanard", 6], ["standerd", 5], ["stadard", 5]], start: [["star", 4], ["sart", 3], ["stard", 3], ["stat", 2], ["satrt", 2]], started: [["stated", 8], ["stared", 5], ["startet", 4]], starter: [["started", 6], ["stater", 2]], starting: [["staring", 19], ["stating", 6], ["startin", 3], ["sorting", 2]], starts: [["sarts", 4], ["stars", 4], ["tarts", 3], ["stats", 2]], state: [["sate", 11], ["stat", 5], ["statue", 2], ["stage", 2]], stateful: [["statefull", 7]], statement: [["statment", 26], ["statmeent", 11], ["statemnet", 7], ["staement", 3], ["statemen", 2]], statements: [["statments", 16], ["statemens", 6], ["statemetns", 2], ["tatements", 2]], static: [["staic", 6], ["statis", 5], ["statia", 2], ["statuc", 2], ["statc", 2]], statically: [["staticaly", 5], ["staticly", 4], ["staically", 2]], statistics: [["statistcs", 4], ["statsitics", 2], ["stastics", 2]], status: [["satus", 7], ["stutus", 4], ["sttaus", 4], ["staus", 4], ["statis", 3]], stem: [["steam", 2], ["stemm", 2], ["steem", 2]], step: [["setp", 7], ["stpe", 4], ["stap", 2], ["steo", 2]], stephen: [["stephan", 6]], still: [["stil", 13], ["sill", 5], ["till", 4], ["style", 2]], stopped: [["stoppped", 13], ["stoped", 7]], stopping: [["stoping", 10], ["stoppping", 2]], storage: [["stroage", 9], ["storge", 6], ["sotrage", 5], ["strorage", 5], ["storange", 4]], store: [["strore", 3], ["stor", 2], ["stroe", 2], ["sotre", 2]], stored: [["stores", 5], ["tored", 2], ["sotred", 2], ["strored", 2]], stores: [["sotres", 9], ["stored", 3]], storybook: [["storyboook", 4], ["stoybook", 2]], straight: [["straigh", 4], ["strait", 3], ["straigt", 3], ["striaght", 2]], strategy: [["stategy", 5], ["stragegy", 4], ["stratgey", 4], ["startegy", 3], ["strategie", 2]], stream: [["steam", 9], ["stram", 4], ["tream", 2], ["strem", 2], ["strean", 2]], strength: [["strenght", 9], ["strengh", 3]], stretch: [["strech", 12]], strict: [["scrict", 10], ["stict", 4], ["string", 2], ["srict", 2]], strictly: [["stictly", 4], ["striclty", 3], ["stricly", 2], ["strictily", 2]], string: [["stirng", 38], ["sring", 16], ["strign", 14], ["sting", 12], ["strin", 5]], stringify: [["strigify", 4], ["strinfigy", 2], ["stingify", 2]], strings: [["stings", 10], ["strigns", 3]], strip: [["stip", 4], ["trim", 2]], strong: [["stong", 4], ["string", 3]], strongly: [["stronly", 6], ["strognly", 2]], structure: [["strucutre", 11], ["struture", 7], ["stucture", 7], ["sturcture", 6], ["strcture", 3]], structured: [["structed", 4], ["structued", 2], ["stuctured", 2]], studio: [["stuido", 10], ["stdio", 4], ["studo", 3], ["stuio", 3]], style: [["styel", 3], ["syle", 2], ["sytle", 2]], styles: [["syles", 7], ["sytles", 3], ["styls", 3], ["styes", 2]], subclass: [["sublcass", 5], ["sublass", 4], ["suclass", 2]], subclasses: [["sublcasses", 4], ["subclassses", 4], ["sublclasses", 4], ["subclases", 3]], submission: [["submisison", 5], ["submittion", 3], ["submision", 2]], submit: [["sumbit", 9], ["sumbmit", 4], ["sumit", 3], ["summit", 3], ["subit", 2]], submitted: [["sumbitted", 4], ["submited", 2]], submitting: [["submiting", 9], ["sumbitting", 2]], subscribe: [["subsribe", 6], ["subscibe", 5], ["suscribe", 3], ["subcribe", 2], ["subscribemm", 2]], subscribed: [["subcribed", 4], ["susbcribed", 4]], subscriber: [["subcriber", 6], ["subsciber", 4], ["subscirber", 2], ["subscriger", 2]], subscription: [["subscribtion", 7], ["subscripion", 4], ["subcription", 4], ["subscripton", 3], ["subscribiton", 2]], subsequent: [["subsquent", 5], ["susequent", 2], ["subsequant", 2]], substantially: [["substantivly", 9]], substitute: [["subsitute", 7], ["substitue", 6], ["substitude", 3], ["substiture", 2], ["subtitude", 2]], substitution: [["subsitution", 9], ["substituion", 8], ["substition", 6]], substitutions: [["substitions", 5], ["substituions", 5], ["substututions", 4]], subsystem: [["susbsystem", 16], ["subsytem", 6]], subtract: [["substract", 17]], subtracting: [["substracting", 8]], subtraction: [["substraction", 8]], subtractor: [["substractor", 9]], subtracts: [["substracts", 11]], subuid: [["subid", 10]], succeed: [["succeeed", 5], ["suceed", 4], ["succedd", 2]], succeeded: [["succeded", 23], ["suceeded", 8], ["successed", 3]], succeeds: [["suceeds", 11], ["succeds", 5], ["succuess", 2]], success: [["sucess", 46], ["succcess", 4], ["seccess", 2], ["succees", 2]], successful: [["succesful", 532], ["successfull", 98], ["succesfull", 69], ["sucessful", 37], ["sucessfull", 8]], successfully: [["succesfully", 225], ["successfuly", 64], ["sucessfully", 58], ["successfullly", 29], ["succefully", 8]], succinct: [["succint", 8]], succinctly: [["succintly", 7]], such: [["suck", 3], ["sush", 3], ["duch", 2]], suddenly: [["suddently", 6]], sudo: [["squdo", 4], ["sude", 2], ["sudp", 2]], sufficient: [["sufficent", 17], ["suffcient", 2], ["suffucient", 2]], suffix: [["sufix", 8], ["suffic", 5]], suit: [["suite", 16], ["suot", 2]], suitable: [["suiteable", 5], ["sutable", 2]], suite: [["suit", 11]], summary: [["summery", 16], ["summmary", 8], ["sumary", 4], ["summart", 4]], supernodes: [["supnernodes", 6]], superposition: [["superpesition", 4], ["superpostioin", 4]], superseded: [["superceded", 7], ["superseeded", 4]], supplied: [["suplied", 6], ["supllied", 3], ["suppled", 2], ["supplies", 2]], supply: [["suppy", 5], ["suppply", 2]], support: [["suport", 21], ["suppport", 16], ["suppot", 9], ["upport", 8], ["supprot", 8]], supported: [["suported", 18], ["suppported", 11], ["suppored", 8], ["suppoted", 6], ["supoorted", 4]], supporting: [["supporitng", 5], ["supporing", 4], ["suporting", 2], ["supportung", 2]], supports: [["suports", 8], ["suppports", 5], ["suppors", 4], ["suppots", 3], ["sports", 2]], suppress: [["supress", 55], ["surpress", 8], ["supprress", 2], ["oppress", 2]], suppressed: [["supressed", 23], ["suppresed", 2]], suppresses: [["supresses", 6], ["surpresses", 3]], sure: [["shure", 11], ["sur", 7], ["ture", 4], ["sue", 3]], surface: [["surfaec", 6]], swarm: [["swam", 4], ["swarmm", 2]], swift: [["swfit", 6], ["wwift", 2]], switch: [["swith", 9], ["swtich", 6], ["swich", 3], ["swicth", 3], ["siwtch", 2]], switches: [["switchs", 8], ["swiches", 2]], switching: [["siwtching", 3], ["witching", 2], ["swtiching", 2]], symbol: [["symble", 10], ["symol", 2]], symbolic: [["symbol", 4], ["symbolick", 3], ["symboilc", 2]], symbols: [["symbles", 8], ["sybols", 2]], symmetric: [["symetric", 13], ["symmetrix", 2]], sync: [["synch", 6]], synchronization: [["syncronization", 34], ["sychnronization", 6], ["syncronisation", 3], ["syncrhonization", 3], ["synchronisation", 2]], synchronize: [["syncronize", 8], ["syncronise", 3]], synchronized: [["syncronized", 8], ["synchronzied", 2], ["synchronied", 2]], synchronizes: [["syncronizes", 6]], synchronous: [["syncronous", 13], ["sycnhronous", 4], ["asynchronous", 3], ["syncrounous", 2], ["synchrounous", 2]], synchronously: [["syncronously", 8], ["synchrorously", 7], ["asynchronously", 5], ["synchonrously", 5], ["synchronousely", 4]], syntactic: [["syntatic", 8]], syntax: [["sytax", 8], ["sytnax", 8], ["synax", 7], ["synatx", 7], ["sytanx", 5]], system: [["sytem", 58], ["systen", 3], ["systme", 3], ["ststem", 3], ["syystem", 2]], systemd: [["systmed", 4], ["sytemd", 2]], systems: [["sytems", 4], ["shystems", 2]], table: [["talbe", 3], ["tabble", 3]], tabular: [["tablular", 5], ["tabluar", 2]], tag: [["tage", 4], ["tay", 2]], take: [["taken", 4], ["taks", 3], ["time", 2]], target: [["targed", 9], ["taget", 8], ["targe", 7], ["traget", 6], ["targer", 6]], targeted: [["targetted", 41], ["targed", 3]], targeting: [["targetting", 52]], targets: [["tragets", 2], ["tarets", 2], ["tagets", 2]], task: [["taks", 8], ["tast", 2]], tasks: [["taks", 5], ["taska", 4], ["taaks", 2], ["bgtasks", 2]], tcp: [["tpc", 4], ["http", 2]], technical: [["techincal", 4], ["techical", 3], ["technial", 2]], technically: [["techincally", 7], ["techically", 2]], technique: [["techique", 3], ["tecnique", 3]], template: [["tempalte", 37], ["tempate", 6], ["templace", 5], ["temlate", 4], ["templae", 4]], templates: [["tempaltes", 18]], temporarily: [["temporary", 7], ["temporarly", 6], ["temporarially", 3], ["temporarely", 2], ["tempoarily", 2]], temporary: [["temprary", 7], ["temporay", 4], ["temporrary", 4], ["temporarily", 4], ["tempory", 4]], tenant: [["tenent", 4], ["tennant", 3], ["tentant", 2]], tensor: [["tenor", 4], ["tonsor", 2]], terminal: [["temrinal", 21], ["termianl", 7], ["teminal", 3], ["termimal", 2], ["tmerinal", 2]], terminate: [["termiante", 6], ["termiate", 2], ["termate", 2]], test: [["text", 15], ["tes", 6], ["tet", 4], ["testsr", 3], ["tets", 2]], testing: [["testiing", 7], ["tesing", 5], ["testin", 3], ["esting", 2]], tests: [["tetss", 20], ["tets", 3]], text: [["test", 26], ["txt", 2], ["fext", 2], ["tex", 2], ["texrt", 2]], tfvc: [["tfsvc", 6]], than: [["then", 277], ["that", 92], ["the", 8], ["thank", 7], ["thant", 7]], thanks: [["thansk", 6]], that: [["the", 102], ["than", 57], ["taht", 56], ["tha", 38], ["what", 25]], the: [["teh", 204], ["he", 175], ["th", 112], ["they", 72], ["to", 71]], their: [["there", 44], ["thier", 26], ["they", 10], ["ther", 9], ["theire", 4]], them: [["then", 48], ["the", 23], ["theme", 6], ["they", 4], ["tham", 2]], theme: [["them", 11]], themselves: [["themeselves", 6], ["themsevles", 4], ["theimselves", 2], ["tmeselves", 2]], then: [["the", 100], ["than", 99], ["them", 16], ["they", 3], ["when", 3]], there: [["the", 39], ["their", 21], ["ther", 12], ["here", 7], ["they", 5]], therefore: [["therefor", 96], ["therfore", 7], ["thereofre", 3]], these: [["this", 134], ["those", 14], ["thes", 13], ["thse", 11], ["there", 9]], they: [["the", 115], ["there", 11], ["then", 3], ["he", 3], ["their", 2]], thing: [["think", 8], ["this", 3]], things: [["thigns", 5], ["thinks", 3], ["thigs", 3]], think: [["thing", 6], ["thin", 2]], third: [["thrid", 10], ["thirs", 2], ["fhird", 2]], this: [["ths", 66], ["the", 63], ["his", 40], ["these", 36], ["thsi", 16]], thoroughly: [["throughly", 7], ["thouroughly", 3]], those: [["thos", 12], ["these", 3], ["lose", 3], ["thoose", 2], ["thsoe", 2]], though: [["thought", 12], ["through", 6], ["tough", 5], ["thou", 3]], thought: [["though", 12], ["tought", 2]], thread: [["thead", 10], ["tread", 9], ["pthread", 4], ["thrad", 3], ["thred", 2]], threadscollector: [["threadscolletcor", 8]], three: [["tree", 14], ["thre", 3]], threshold: [["treshold", 48], ["threshhold", 18], ["threhold", 4], ["theshold", 4], ["threashold", 3]], thresholds: [["tresholds", 5], ["thersholds", 2]], through: [["though", 77], ["throught", 62], ["trough", 36], ["thought", 12], ["thorugh", 11]], throughout: [["througout", 6], ["throught", 6], ["throughtout", 2], ["thoughout", 2]], throughput: [["througput", 8], ["troughput", 3]], throw: [["thow", 8], ["trow", 3], ["thrown", 2]], thrown: [["throw", 10], ["trown", 5], ["thrwon", 2]], time: [["tiem", 6], ["tim", 5], ["timer", 3], ["thime", 2], ["type", 2]], timeout: [["timout", 37], ["tiemout", 10], ["timeot", 4], ["timeuot", 3], ["timedout", 2]], timestamp: [["timetamp", 8], ["timestmap", 6], ["timestap", 4], ["timstamp", 2], ["timpestamp", 2]], timestamps: [["timestmaps", 6], ["timstamps", 4], ["timestampdb", 2]], timezone: [["timzezone", 4], ["timezon", 2], ["timzeone", 2]], tip: [["tipp", 5], ["top", 2]], title: [["tile", 11], ["ttile", 4], ["tite", 4], ["titel", 3], ["titile", 3]], tls: [["tsl", 7], ["tcp", 4]], todo: [["tood", 21], ["tdod", 4], ["tooo", 2]], together: [["toghether", 4], ["togehter", 4], ["togather", 3], ["togther", 2]], toggle: [["toogle", 4], ["toggler", 3]], token: [["toke", 16], ["tolen", 5], ["tokan", 2], ["ttoken", 2]], tolerance: [["tolerange", 5], ["tolerace", 4], ["tolerence", 2]], tomcat: [["tomat", 7], ["tomact", 4]], toml: [["tmol", 3], ["tml", 2], ["yml", 2], ["yaml", 2]], too: [["to", 134], ["two", 2]], tool: [["too", 7], ["toll", 4]], toolkit: [["tookit", 7]], tooltip: [["tooptip", 4], ["tootlip", 4], ["ooltip", 2]], top: [["to", 7], ["or", 2], ["op", 2], ["too", 2]], total: [["totol", 7], ["toal", 2]], tprop: [["tcprop", 8]], tracking: [["tacking", 3], ["tractking", 2], ["trackinga", 2], ["trakcing", 2]], tradable: [["tradeable", 6]], traditional: [["traditionnal", 4], ["tradional", 2], ["traidtional", 2], ["traditonal", 2], ["tranditional", 2]], traffic: [["traffice", 8], ["trafic", 7]], training: [["trianing", 14], ["traning", 10], ["trainig", 6], ["traing", 5], ["trainning", 4]], trajectory: [["trajectry", 2], ["trayectory", 2], ["trajextory", 2]], transaction: [["transation", 41], ["transaciton", 9], ["transcation", 8], ["transction", 7], ["trasnaction", 3]], transactions: [["tranactions", 30], ["transations", 4], ["transactons", 2], ["transcations", 2], ["transsactions", 2]], transcoding: [["trancoding", 2], ["tanscoding", 2], ["transcodign", 2]], transcription: [["trascription", 6]], transfer: [["tranfer", 7], ["transfert", 3], ["transfere", 2], ["transfor", 2], ["tranfter", 2]], transferred: [["transfered", 73], ["tranferred", 3], ["tranfered", 3], ["transferd", 2]], transferring: [["transfering", 27], ["tranfering", 2], ["trasferring", 2]], transform: [["tranform", 25], ["transfom", 4], ["transfirn", 2]], transformation: [["tranformation", 23], ["transofrmation", 6], ["transforamtion", 3], ["trasnformation", 3], ["trnasformation", 3]], transformations: [["tranformations", 7], ["transormations", 2], ["transformaitons", 2]], transformed: [["tranformed", 6], ["transformd", 3]], transformer: [["tranformer", 14], ["transfomer", 4], ["trasnformer", 2]], transforms: [["tranforms", 5], ["transformes", 2], ["trnasforms", 2]], transition: [["transistion", 4], ["tranisition", 3], ["transtion", 2], ["tranition", 2]], transitionspec: [["transtionspec", 6]], translate: [["tranlate", 19], ["tnraslate", 2]], translated: [["tralated", 3], ["tranlated", 2], ["trasnlated", 2], ["traslated", 2]], translation: [["traslation", 9], ["translator", 4], ["transaltion", 3], ["tranlsation", 3], ["transation", 3]], transmission: [["transmition", 9], ["tranmission", 5], ["tranmsission", 2]], transparent: [["transprent", 4], ["tranparent", 2]], transport: [["tranport", 5], ["tranpsport", 2]], transpose: [["tranpose", 9], ["tanspose", 2]], traversable: [["travesable", 4], ["traversible", 2]], treat: [["threat", 7], ["thread", 2]], treated: [["treted", 2], ["threaded", 2], ["treatet", 2]], treatment: [["treatement", 5], ["treatenment", 2]], tree: [["three", 6], ["treee", 4]], trial: [["trail", 6]], tries: [["trys", 57], ["tryes", 4]], trigger: [["triger", 11], ["triggle", 4], ["triggere", 3], ["trirger", 3], ["trriger", 2]], triggered: [["trigged", 9], ["triggerred", 7], ["triggerd", 6], ["tiggered", 2], ["triggers", 2]], triple: [["tripe", 3], ["trippel", 2], ["tripple", 2]], trivial: [["trival", 39], ["tivial", 3]], troubleshooting: [["trooublshooting", 8], ["troublshooting", 7], ["trobleshooting", 5], ["troublehshooting", 3], ["troubleshotting", 2]], true: [["ture", 32], ["tru", 7], ["atrue", 3], ["rue", 3], ["frue", 2]], truly: [["truely", 8], ["tryly", 2]], truncate: [["truncat", 5], ["tuncate", 2], ["trucnate", 2]], truths: [["truthes", 10]], tuple: [["tupel", 4], ["touple", 2], ["tupe", 2]], turn: [["trun", 6], ["tun", 5], ["tern", 4], ["term", 2], ["return", 2]], tutorial: [["tuturial", 9], ["toturial", 3], ["tutiroal", 3], ["totorial", 2], ["turorial", 2]], twitter: [["twiter", 3], ["twittetr", 3], ["twiiter", 2]], two: [["to", 89], ["tow", 15], ["teo", 2], ["twe", 2]], txt: [["xt", 4], ["tx", 2]], type: [["tyoe", 11], ["tpye", 9], ["time", 5], ["typ", 4], ["tyep", 3]], typeroots: [["typroots", 4], ["typesroots", 2]], types: [["typs", 2], ["tpyes", 2], ["bypes", 2]], typescript: [["typscript", 3], ["tpyescript", 3], ["typescrip", 3], ["typesript", 2], ["typesrript", 2]], typically: [["tipically", 14], ["typcially", 5], ["typially", 4], ["typicaly", 4], ["typical", 3]], typography: [["typograpy", 2], ["ttypography", 2], ["typograhy", 2]], ubuntu: [["ubutntu", 21], ["ubunutu", 12], ["ubunut", 5], ["ubutnu", 5], ["unbuntu", 3]], udp: [["ucp", 7]], ukrainian: [["ukranian", 7]], unable: [["unbale", 3], ["unstable", 2], ["inable", 2], ["enable", 2]], unambiguous: [["unambigious", 16]], unauthorized: [["authorized", 5], ["unauthorised", 3], ["unautorized", 3], ["unathorized", 2], ["aunauthorized", 2]], unavailability: [["unavailiability", 4], ["unavailibility", 3], ["unavialability", 2]], unavailable: [["unavilable", 10], ["unavaible", 3]], uncomment: [["uncommnet", 3], ["uncoment", 2], ["uncumment", 2]], uncommitted: [["uncommited", 27]], unconfirmed: [["uncofirmed", 10], ["uunconfirmed", 8]], uncontrolled: [["controlled", 12]], undefined: [["undefind", 3], ["undefinend", 2], ["underfined", 2], ["undefinfed", 2], ["undfined", 2]], under: [["unter", 5], ["unde", 3], ["hunder", 2]], underlying: [["underlaying", 24], ["underyling", 16], ["underling", 9], ["undelying", 5], ["underline", 3]], understand: [["undestand", 11]], understanding: [["undestanding", 6], ["undertanding", 5], ["understading", 3]], undesirable: [["undesireable", 7], ["undersirable", 2]], unexpected: [["expected", 9], ["unxepected", 3], ["unexpeted", 2]], unfortunately: [["unfortunatly", 12], ["unfortunatelly", 11], ["unfortunetly", 4], ["unfortuantely", 3], ["unforunately", 2]], unhealthy: [["unhealty", 10], ["unealthy", 5]], uninitialized: [["unitialized", 15], ["uninitalized", 5], ["uninitialised", 2]], uninstall: [["unstall", 3], ["install", 2], ["unistall", 2]], unique: [["unqiue", 39], ["uniqe", 10], ["uniue", 6], ["uniqueue", 4], ["uniq", 3]], unit: [["uint", 10], ["init", 6]], universal: [["univeral", 8], ["universial", 3], ["unverisal", 2], ["unversal", 2]], unknown: [["unkown", 96], ["unknow", 48], ["uknown", 23], ["unknwon", 12], ["unknonw", 8]], unless: [["uless", 6], ["unelss", 2]], unlimited: [["unlimeted", 4], ["ulimited", 4]], unmarshalling: [["unmarshaling", 3], ["unmashalling", 3], ["unarmshalling", 2]], unminified: [["unminifed", 12]], unnecessarily: [["unneceesarily", 42], ["unneccesarily", 5], ["unnessarily", 3]], unnecessary: [["unecessary", 30], ["unneccessary", 17], ["unncessary", 12], ["uneccessary", 10], ["unnecesary", 4]], unneeded: [["unneded", 7], ["uneeded", 2]], unofficial: [["unoffical", 4], ["inofficial", 2], ["inoffical", 2]], unoptimized: [["unoptimzed", 7]], unpredictable: [["unpredicatble", 4], ["unpredicatable", 2]], unsigned: [["unisgned", 10], ["unsinged", 4], ["unsgined", 3], ["unisigned", 2]], unspecified: [["unespecified", 4], ["unspecfied", 2]], unstable: [["unstalbe", 2], ["untable", 2], ["instable", 2]], unsubscribe: [["unsubsribe", 5], ["unsunscribe", 2], ["unsbscribe", 2]], unsuccessful: [["unsuccesful", 25], ["unsuccessfull", 11], ["unsuccesfull", 3], ["unsucessful", 2]], unsupported: [["unsuported", 5], ["unsuppoted", 3], ["unsupporter", 2]], until: [["untill", 25], ["unitl", 5], ["util", 5], ["unti", 2]], unused: [["unsused", 3], ["usused", 3], ["unsed", 3], ["usunsed", 2], ["unuses", 2]], unusual: [["unusal", 4], ["unusial", 2]], upcoming: [["upcomming", 7]], update: [["udpate", 42], ["upate", 13], ["updaye", 4], ["updste", 4], ["updaet", 3]], updated: [["udpated", 18], ["updates", 7], ["upadted", 4], ["undated", 4], ["upated", 4]], updateoffset: [["udpateoffset", 7]], updates: [["upates", 4], ["updated", 4], ["updats", 3], ["udpates", 2]], upgrade: [["ugprade", 2], ["uprgade", 2], ["updgrade", 2]], upgrading: [["uprading", 2], ["ugprading", 2], ["uograding", 2], ["upgading", 2]], upload: [["uplaod", 13]], uploads: [["uplaods", 5], ["uploades", 2], ["uplods", 2]], upon: [["uppon", 5], ["upone", 3], ["on", 2]], uppercase: [["upercase", 7]], uri: [["ui", 11], ["url", 2]], url: [["uri", 7], ["src", 3]], usability: [["useability", 3], ["usabiliy", 3]], usable: [["useable", 13], ["useble", 2], ["usuable", 2]], usage: [["useage", 18], ["ussage", 5], ["uage", 4], ["usege", 4], ["usgae", 2]], use: [["user", 98], ["us", 58], ["sue", 7], ["ues", 7], ["ue", 7]], usebuiltins: [["usebuilins", 8]], used: [["uses", 23], ["user", 19], ["usd", 15], ["ued", 6], ["useddd", 6]], useful: [["usefull", 124], ["userful", 5], ["usefule", 5], ["usful", 4], ["uesful", 4]], user: [["use", 32], ["used", 11], ["uer", 5], ["uesr", 3], ["suer", 3]], username: [["usernane", 7], ["usenrame", 3], ["usename", 3], ["usrename", 2], ["userame", 2]], users: [["uses", 10], ["usrs", 2]], uses: [["users", 10], ["ues", 3], ["used", 2]], using: [["usuing", 17], ["useing", 16], ["usig", 9], ["usign", 9], ["usin", 8]], usual: [["usuall", 4], ["usualt", 2]], usually: [["usally", 14], ["ususally", 6], ["usualy", 4], ["ussually", 3], ["usuallly", 3]], utilities: [["utilites", 23], ["utilties", 16], ["utilies", 5], ["utlities", 4], ["utilisities", 3]], utility: [["utiltiy", 6], ["utilitiy", 4], ["utilty", 4], ["utitlity", 4], ["utiility", 2]], utilized: [["utalized", 4], ["utilizied", 2]], utilizing: [["utiliziing", 4], ["utilising", 2]], vaex: [["veax", 6]], valid: [["vaild", 24], ["valud", 4]], validate: [["validata", 6], ["validade", 4], ["validte", 2], ["valdiate", 2], ["vaidate", 2]], validatepassword: [["validtepassword", 6]], validatetoken: [["validatatoken", 6]], validation: [["valiation", 9], ["validatoin", 5], ["validaton", 3], ["vaidation", 3], ["valdiation", 3]], validity: [["valitidy", 4], ["vality", 2]], validityprototype: [["validiyprototype", 6]], value: [["vaule", 16], ["vale", 14], ["val", 10], ["valeu", 9], ["vlaue", 9]], valued: [["valueed", 6]], values: [["vales", 6], ["valus", 6], ["valuse", 3], ["valued", 3], ["vlaues", 3]], variable: [["varialbe", 40], ["varaible", 26], ["varible", 18], ["varibale", 12], ["variale", 7]], variables: [["varaibles", 29], ["varibles", 18], ["variabes", 10], ["varibales", 8], ["varialbles", 7]], variant: [["varient", 7], ["varian", 2], ["varaint", 2]], variety: [["variaty", 6], ["varity", 3], ["variedy", 2], ["cariety", 2]], various: [["varios", 11], ["variuos", 4], ["vatious", 3], ["varous", 3], ["varions", 3]], vector: [["venctor", 8], ["vecctor", 3]], vehicles: [["vechiles", 4], ["vehicules", 2]], vendor: [["vender", 7], ["vendro", 2]], verification: [["verifcation", 7], ["verfication", 6], ["verrification", 2], ["veriication", 2], ["verifiation", 2]], verifies: [["verifys", 3], ["verfies", 3], ["verfires", 3]], verify: [["verity", 14], ["veryfy", 4], ["verifiy", 4], ["veirfy", 3], ["verfiy", 3]], verifying: [["verifing", 5], ["verfying", 3]], version: [["verison", 87], ["verion", 81], ["verson", 25], ["versin", 17], ["vesion", 13]], versioning: [["versionning", 14], ["verisoning", 2]], versions: [["verisons", 8], ["verions", 7]], vertical: [["veritcal", 5], ["vertices", 4], ["verical", 3], ["vertycal", 3], ["vertial", 3]], vice: [["vise", 10], ["visa", 3]], video: [["vide", 5], ["vido", 2], ["vidoe", 2]], videobandwidthlimit: [["videbandwidthlimit", 9]], videostretch: [["videostrech", 15]], view: [["vew", 6], ["veiw", 4], ["ciew", 2], ["viuew", 2]], viewdisappearing: [["viewdissapearing", 6]], virtual: [["virutal", 23], ["virual", 9], ["vitual", 3], ["virtua", 3], ["irtual", 2]], virtualbox: [["vitualbox", 3], ["virtulbox", 2], ["virtubalbox", 2]], virtualenv: [["virutalenv", 5], ["virualenv", 4], ["vitualenv", 3]], virtualization: [["virtualizaion", 10], ["virtualzation", 9], ["virtualisation", 4], ["virtulization", 2]], visibility: [["visiblity", 29], ["visibililty", 12], ["visibilty", 6], ["visbility", 3], ["visilbility", 2]], visible: [["visibile", 12], ["visisble", 5], ["visble", 3], ["visibel", 2], ["visiable", 2]], visit: [["vist", 8], ["vistit", 5], ["visite", 2]], visited: [["vistied", 6], ["visted", 5], ["viisted", 2]], visual: [["vistual", 3], ["visusal", 2], ["visua", 2], ["visaul", 2]], visualization: [["visualiation", 5], ["vizualization", 5], ["visulization", 4], ["visualzation", 3], ["visualizaion", 2]], vocabulary: [["vocabuary", 3], ["vocabluary", 3], ["vacabulary", 3], ["vacaburary", 2]], volume: [["volumn", 8], ["voume", 7], ["volumne", 5], ["volumpe", 2], ["volumen", 2]], vulnerabilities: [["vunerabilities", 5], ["vulnerabilites", 5]], vulnerability: [["vulnerbility", 6], ["vulerability", 4], ["vulnerabilty", 3], ["vunerability", 2], ["vulunerability", 2]], waiting: [["wating", 7], ["waitting", 7], ["writing", 4], ["waitng", 2], ["witing", 2]], want: [["what", 20], ["wnat", 12], ["wan", 9], ["wany", 4], ["whant", 4]], warehouse: [["warehose", 9]], warning: [["waring", 6], ["warining", 4], ["warnning", 4], ["wanring", 3], ["warnng", 2]], warnings: [["warings", 9], ["wranings", 5], ["warnigns", 4], ["wanrings", 2], ["warngings", 2]], was: [["is", 11], ["as", 6], ["wwas", 2], ["way", 2], ["whas", 2]], way: [["was", 9], ["wat", 4], ["wey", 2]], webhook: [["webook", 9], ["webhopok", 2]], webpack: [["wepback", 5], ["wabpack", 3], ["webapck", 3]], website: [["webiste", 14], ["wesbite", 2], ["webstite", 2], ["wbesite", 2]], websockets: [["weboskcets", 4], ["websokets", 2]], weight: [["weigth", 14]], weights: [["weigths", 11], ["wieghts", 4]], weird: [["wierd", 7]], welcome: [["wellcome", 5], ["weclome", 3]], well: [["will", 8], ["weel", 3], ["welwl", 3], ["wel", 2]], were: [["where", 85], ["are", 5], ["ware", 5]], what: [["that", 6], ["want", 6], ["waht", 4], ["was", 2]], when: [["then", 19], ["whe", 13], ["whne", 8], ["whan", 7], ["where", 7]], whenever: [["whenver", 18], ["whenevfer", 2], ["whever", 2]], where: [["were", 37], ["wher", 4], ["hwere", 3], ["when", 3]], whereas: [["wheras", 14]], wherever: [["whereever", 17], ["whenever", 2]], whether: [["wether", 229], ["wheter", 67], ["weather", 45], ["wheather", 12], ["whehter", 7]], which: [["wich", 80], ["with", 26], ["witch", 18], ["whcih", 16], ["whic", 5]], while: [["wile", 7], ["whlie", 6], ["will", 5], ["whie", 2], ["whiule", 2]], whitelist: [["whiltelist", 2], ["whitepist", 2], ["whilelist", 2]], whitespace: [["witespace", 3], ["whitepace", 2], ["whitepsace", 2]], whole: [["hole", 8], ["while", 7]], whom: [["who", 4], ["whon", 2]], whose: [["whos", 9], ["whoose", 2]], why: [["hy", 2], ["we", 2], ["wy", 2]], width: [["with", 19], ["witdh", 8], ["widht", 7], ["widt", 3], ["wdith", 3]], wildcard: [["wilcard", 7]], will: [["wil", 73], ["with", 58], ["well", 16], ["wiil", 8], ["fill", 7]], window: [["winodw", 7], ["widnow", 4], ["indow", 2], ["windo", 2]], windows: [["widnows", 7], ["windos", 5], ["windwos", 4], ["windws", 3], ["windoes", 2]], wish: [["with", 24], ["whish", 11], ["which", 6]], with: [["wit", 45], ["will", 39], ["wtih", 34], ["wiht", 27], ["wih", 18]], withdrawal: [["withrawal", 9], ["withdrawl", 2]], withhold: [["withold", 14]], within: [["withing", 64], ["with", 12], ["whithin", 5], ["witin", 4], ["whitin", 2]], without: [["wihtout", 30], ["whithout", 15], ["witout", 12], ["wihout", 9], ["withouth", 6]], wizard: [["wizzard", 10], ["wizrd", 3]], wladimir: [["wladmir", 41]], word: [["work", 10], ["world", 2], ["workd", 2]], worker: [["woker", 5], ["workder", 4], ["wroker", 2]], workflow: [["worflow", 6], ["worklow", 6], ["worfklow", 5]], working: [["workign", 6], ["wokring", 5], ["workin", 4], ["woring", 4], ["workong", 3]], workspace: [["worksapce", 4], ["worspace", 3], ["worskapce", 2]], world: [["word", 12]], worst: [["worse", 10], ["wost", 2]], would: [["woud", 13], ["whould", 11], ["could", 6], ["woudl", 5], ["woudld", 5]], wrap: [["wrapp", 7], ["warp", 5]], wrapper: [["wraper", 7], ["wapper", 2]], wrapperisbody: [["wrappesisbody", 11]], wraps: [["wrapps", 15], ["warps", 2]], writable: [["writeable", 23]], write: [["wirte", 11], ["wite", 3]], writer: [["writter", 4], ["writier", 2]], writing: [["writting", 54]], written: [["writen", 41], ["write", 6], ["writed", 5], ["writte", 4], ["writtein", 3]], www: [["wwww", 9]], xen: [["xem", 6]], xlsx: [["xlsl", 9]], xml: [["yml", 3], ["xaml", 2], ["xm", 2]], xxxxx: [["xxxx", 6]], yaml: [["yml", 16], ["aml", 2]], year: [["yeas", 9], ["ear", 2]], yellow: [["yello", 6]], yield: [["yeild", 14], ["yeld", 2]], yielded: [["yieleded", 6]], yields: [["yeilds", 8]], yml: [["yaml", 27]], you: [["your", 239], ["yo", 17], ["ou", 16], ["tou", 12], ["yu", 10]], your: [["you", 840], ["yoru", 22], ["our", 17], ["yout", 13], ["yor", 12]], yourself: [["youself", 6], ["yourslef", 2]], zookeeper: [["zookeper", 11], ["zookeepr", 10], ["zookeeepr", 3]] } };

// src/core/casing.ts
function matchCasing(source, target) {
  if (source.length === 0 || target.length === 0) {
    return target;
  }
  const letters = source.replace(/[^A-Za-z]/g, "");
  if (letters.length > 1 && letters === letters.toUpperCase()) {
    return target.toUpperCase();
  }
  const first = source[0];
  if (first && first === first.toUpperCase() && first !== first.toLowerCase()) {
    return target[0].toUpperCase() + target.slice(1);
  }
  return target.toLowerCase();
}

// src/core/aiTells.ts
var KOBAK_CITATION = "Kobak et al. (2025) \xB7 Science Advances";
var FORMATTING_EM_DASH_CITATION = "formatting heuristic \xB7 em-dash downgrade";
var FORMATTING_SMART_QUOTE_CITATION = "formatting heuristic \xB7 smart-quote flatten";
var UNPAIRED_SENTENCE_SPLIT_SHARE = 0.45;
var EXCESS_LLM_LEXICON = {
  delve: ["dig", "look", "go"],
  delves: ["digs", "looks"],
  delved: ["dug", "looked"],
  delving: ["digging", "looking"],
  intricate: ["complex", "detailed", "tricky"],
  intricately: ["closely", "tightly"],
  meticulous: ["careful", "thorough"],
  meticulously: ["carefully", "closely"],
  pivotal: ["key", "major", "central"],
  underscore: ["highlight", "show", "stress"],
  underscores: ["highlights", "shows"],
  underscored: ["highlighted", "showed"],
  underscoring: ["highlighting", "showing"],
  realm: ["area", "field", "space"],
  realms: ["areas", "fields"],
  showcase: ["show", "highlight"],
  showcases: ["shows", "highlights"],
  showcased: ["showed", "highlighted"],
  showcasing: ["showing", "highlighting"],
  crucial: ["key", "important", "critical"],
  crucially: ["importantly", "mostly"],
  leverage: ["use", "rely on"],
  leverages: ["uses", "relies on"],
  leveraged: ["used", "relied on"],
  leveraging: ["using", "relying on"],
  tapestry: ["mix", "blend"],
  foster: ["build", "encourage", "support"],
  fosters: ["builds", "encourages", "supports"],
  fostered: ["built", "encouraged", "supported"],
  fostering: ["building", "encouraging", "supporting"],
  testament: ["proof", "sign"],
  nuanced: ["subtle", "detailed"],
  comprehensive: ["full", "complete", "broad"],
  multifaceted: ["varied", "complex"],
  transformative: ["major", "big"],
  groundbreaking: ["new", "major"],
  paramount: ["essential", "critical"],
  streamline: ["simplify", "speed up"],
  streamlines: ["simplifies", "speeds up"],
  streamlined: ["simplified", "tightened"],
  streamlining: ["simplifying", "speeding up"],
  commendable: ["solid", "good"],
  noteworthy: ["notable", "interesting"],
  elevate: ["raise", "improve", "lift"],
  elevates: ["raises", "improves"],
  elevated: ["raised", "improved"],
  elevating: ["raising", "improving"],
  seamless: ["smooth", "clean"],
  seamlessly: ["smoothly", "cleanly"],
  bolster: ["boost", "back up", "strengthen"],
  bolsters: ["boosts", "strengthens"],
  bolstered: ["boosted", "strengthened"],
  bolstering: ["boosting", "strengthening"],
  vibrant: ["lively", "active"],
  embark: ["start", "begin"],
  embarks: ["starts", "begins"],
  embarked: ["started", "began"],
  embarking: ["starting", "beginning"],
  utilize: ["use"],
  utilizes: ["uses"],
  utilized: ["used"],
  utilizing: ["using"],
  facilitate: ["help", "enable", "run"],
  facilitates: ["helps", "enables"],
  facilitated: ["helped", "enabled"],
  facilitating: ["helping", "enabling"],
  endeavor: ["effort", "project"],
  endeavors: ["efforts", "projects"],
  myriad: ["many", "tons of"],
  aforementioned: ["earlier", "previous"],
  vibrantly: ["actively", "clearly"],
  holistic: ["overall", "broad"],
  synergy: ["overlap", "fit"],
  beacon: ["example", "model"],
  demystify: ["explain", "unpack"],
  demystifying: ["explaining", "unpacking"]
};
var WORD_RE = /\b[A-Za-z]{4,}\b/g;
var EM_DASH_RE = /[ \t]*\u2014[ \t]*/g;
var SMART_QUOTE_RE = /[\u201c\u201d\u2018\u2019]/g;
var FOLLOWING_LOWER_WORD_RE = /^([a-z]+(?:'[a-z]+)?)(?![A-Za-z0-9_])/;
var SUFFIX_RE = /(?:ings?|ed|es|s|ly|er|est)$/;
function flattenSmartQuote(ch) {
  return ch === "\u201C" || ch === "\u201D" ? '"' : "'";
}
function normalizeStem(word) {
  const lower = word.toLowerCase();
  const stripped = lower.replace(SUFFIX_RE, "");
  return stripped.length >= 3 ? stripped : lower;
}
function findAdjacentWord(text, index, direction) {
  if (direction === "prev") {
    const match2 = /([A-Za-z]+)[ \t]*$/.exec(text.slice(0, index));
    return match2 ? match2[1].toLowerCase() : null;
  }
  const match = /^[ \t]*([A-Za-z]+)/.exec(text.slice(index));
  return match ? match[1].toLowerCase() : null;
}
function sharesStemWithNeighbor(candidate, prevWord, nextWord) {
  const neighbors = [prevWord, nextWord].filter((w) => w !== null);
  if (neighbors.length === 0) {
    return false;
  }
  const candidateWords = candidate.split(/\s+/);
  for (const word of candidateWords) {
    const lowerWord = word.toLowerCase();
    const wordStem = normalizeStem(lowerWord);
    for (const neighbor of neighbors) {
      if (lowerWord === neighbor || wordStem === normalizeStem(neighbor)) {
        return true;
      }
    }
  }
  return false;
}
function filterLexicalOptions(lowerWord, options, prevWord, nextWord) {
  if (lowerWord === "testament" && nextWord === "to") {
    return [];
  }
  if (lowerWord === "myriad" && (prevWord === "a" || nextWord === "of")) {
    return [];
  }
  return options.filter((option) => {
    if (lowerWord === "testament" && prevWord === "a" && option === "proof") {
      return false;
    }
    return !sharesStemWithNeighbor(option, prevWord, nextWord);
  });
}
function overlapsClaimed(start, end, claimed) {
  return claimed.some((range) => start < range.end && end > range.start);
}
function isParentheticalPair(text, first, second) {
  const between = text.slice(first.end, second.index);
  return between.trim().length > 0 && !/[.!?\n]/.test(between);
}
function collectAiTellEdits(spans, rng, lexicalProbability, formattingProbability) {
  const edits = [];
  const claimed = [];
  for (const span of spans) {
    if (span.protected) {
      continue;
    }
    if (lexicalProbability > 0) {
      WORD_RE.lastIndex = 0;
      let match;
      while ((match = WORD_RE.exec(span.text)) !== null) {
        const word = match[0];
        const lowerWord = word.toLowerCase();
        const options = EXCESS_LLM_LEXICON[lowerWord];
        if (!options) {
          continue;
        }
        const prevWord = findAdjacentWord(span.text, match.index, "prev");
        const nextWord = findAdjacentWord(
          span.text,
          match.index + word.length,
          "next"
        );
        const usableOptions = filterLexicalOptions(
          lowerWord,
          options,
          prevWord,
          nextWord
        );
        if (usableOptions.length === 0) {
          continue;
        }
        if (rng() >= lexicalProbability) {
          continue;
        }
        const picked = usableOptions[Math.floor(rng() * usableOptions.length)];
        const replacement = matchCasing(word, picked);
        const origStart = span.start + match.index;
        const origEnd = origStart + word.length;
        claimed.push({ start: origStart, end: origEnd });
        edits.push({
          origStart,
          origEnd,
          original: word,
          replacement,
          category: "ai-tell",
          operation: "lexical-swap",
          attributionKind: "paper",
          citation: KOBAK_CITATION,
          probability: Number(lexicalProbability.toFixed(3))
        });
      }
    }
    if (formattingProbability > 0) {
      const dashMatches = [];
      EM_DASH_RE.lastIndex = 0;
      let dashMatch;
      while ((dashMatch = EM_DASH_RE.exec(span.text)) !== null) {
        dashMatches.push({
          index: dashMatch.index,
          end: dashMatch.index + dashMatch[0].length,
          text: dashMatch[0]
        });
      }
      for (let i = 0; i < dashMatches.length; i += 1) {
        const current = dashMatches[i];
        const next = dashMatches[i + 1];
        if (next && isParentheticalPair(span.text, current, next)) {
          i += 1;
          if (rng() >= formattingProbability) {
            continue;
          }
          for (const dash of [current, next]) {
            const origStart2 = span.start + dash.index;
            const origEnd = span.start + dash.end;
            if (overlapsClaimed(origStart2, origEnd, claimed)) {
              continue;
            }
            claimed.push({ start: origStart2, end: origEnd });
            edits.push({
              origStart: origStart2,
              origEnd,
              original: dash.text,
              replacement: ", ",
              category: "ai-tell",
              operation: "em-dash-downgrade",
              attributionKind: "heuristic",
              citation: FORMATTING_EM_DASH_CITATION,
              probability: Number(formattingProbability.toFixed(3))
            });
          }
          continue;
        }
        if (rng() >= formattingProbability) {
          continue;
        }
        const origStart = span.start + current.index;
        const commaEnd = span.start + current.end;
        const wantsSentenceSplit = rng() < UNPAIRED_SENTENCE_SPLIT_SHARE;
        const followingMatch = wantsSentenceSplit && origStart > 0 ? FOLLOWING_LOWER_WORD_RE.exec(span.text.slice(current.end)) : null;
        const followingWord = followingMatch ? followingMatch[1] : null;
        const splitEnd = followingWord ? commaEnd + followingWord.length : commaEnd;
        if (followingWord && !overlapsClaimed(origStart, splitEnd, claimed)) {
          claimed.push({ start: origStart, end: splitEnd });
          edits.push({
            origStart,
            origEnd: splitEnd,
            original: `${current.text}${followingWord}`,
            replacement: `. ${followingWord[0].toUpperCase()}${followingWord.slice(1)}`,
            category: "ai-tell",
            operation: "em-dash-downgrade",
            attributionKind: "heuristic",
            citation: FORMATTING_EM_DASH_CITATION,
            probability: Number(formattingProbability.toFixed(3))
          });
        } else if (!overlapsClaimed(origStart, commaEnd, claimed)) {
          claimed.push({ start: origStart, end: commaEnd });
          edits.push({
            origStart,
            origEnd: commaEnd,
            original: current.text,
            replacement: ", ",
            category: "ai-tell",
            operation: "em-dash-downgrade",
            attributionKind: "heuristic",
            citation: FORMATTING_EM_DASH_CITATION,
            probability: Number(formattingProbability.toFixed(3))
          });
        }
      }
      SMART_QUOTE_RE.lastIndex = 0;
      let quoteMatch;
      while ((quoteMatch = SMART_QUOTE_RE.exec(span.text)) !== null) {
        if (rng() >= formattingProbability) {
          continue;
        }
        const origStart = span.start + quoteMatch.index;
        const origEnd = origStart + 1;
        if (overlapsClaimed(origStart, origEnd, claimed)) {
          continue;
        }
        claimed.push({ start: origStart, end: origEnd });
        edits.push({
          origStart,
          origEnd,
          original: quoteMatch[0],
          replacement: flattenSmartQuote(quoteMatch[0]),
          category: "ai-tell",
          operation: "smart-quote-flatten",
          attributionKind: "heuristic",
          citation: FORMATTING_SMART_QUOTE_CITATION,
          probability: Number(formattingProbability.toFixed(3))
        });
      }
    }
  }
  return edits;
}

// src/core/levenshtein.ts
function levenshteinDistance(a, b) {
  if (a === b) {
    return 0;
  }
  const lenA = a.length;
  const lenB = b.length;
  if (lenA === 0) {
    return lenB;
  }
  if (lenB === 0) {
    return lenA;
  }
  let prev = new Array(lenB + 1);
  let curr = new Array(lenB + 1);
  for (let j = 0; j <= lenB; j += 1) {
    prev[j] = j;
  }
  for (let i = 1; i <= lenA; i += 1) {
    curr[0] = i;
    const chA = a.charCodeAt(i - 1);
    for (let j = 1; j <= lenB; j += 1) {
      const cost = chA === b.charCodeAt(j - 1) ? 0 : 1;
      const del = prev[j] + 1;
      const ins = curr[j - 1] + 1;
      const sub = prev[j - 1] + cost;
      curr[j] = del < ins ? del < sub ? del : sub : ins < sub ? ins : sub;
    }
    const swap = prev;
    prev = curr;
    curr = swap;
  }
  return prev[lenB];
}

// src/core/presets.ts
var PRESET_ORDER = [
  "monday-9am",
  "wednesday-2pm",
  "friday-5pm"
];
var PRESETS = {
  "monday-9am": {
    id: "monday-9am",
    label: "Monday 9am",
    shortDescription: "Light proofread, careful typing (~0.20% UER)",
    targetUer: 2e-3,
    aiTellProbability: 0.15,
    formattingHeuristicProbability: 0.15,
    punctuationRateMultiplier: 0.15,
    punctuationHeuristicProbability: 0.08
  },
  "wednesday-2pm": {
    id: "wednesday-2pm",
    label: "Wednesday 2pm",
    shortDescription: "Casual draft, mild typos (~0.50% UER)",
    targetUer: 5e-3,
    aiTellProbability: 0.35,
    formattingHeuristicProbability: 0.35,
    punctuationRateMultiplier: 0.35,
    punctuationHeuristicProbability: 0.2
  },
  "friday-5pm": {
    id: "friday-5pm",
    label: "Friday 5pm",
    shortDescription: "Dhakal et al. raw typing mean (~1.17% UER)",
    targetUer: 0.0117,
    aiTellProbability: 0.65,
    formattingHeuristicProbability: 0.65,
    punctuationRateMultiplier: 0.65,
    punctuationHeuristicProbability: 0.38
  }
};
var DEFAULT_PRESET = "wednesday-2pm";
var DEFAULT_TOGGLES = {
  spelling: true,
  punctuation: true,
  aiTells: true
};

// src/core/prng.ts
function normalizeSeed(seed) {
  const normalized = Math.floor(Math.abs(seed)) >>> 0;
  return normalized === 0 ? 1 : normalized;
}
function createRng(seed) {
  let state = normalizeSeed(seed);
  return () => {
    state = state + 1831565813 >>> 0;
    let t = Math.imul(state ^ state >>> 15, 1 | state);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

// src/core/punctuation.ts
var INTRO_PHRASES = [
  "However",
  "Meanwhile",
  "Finally",
  "Actually",
  "Fortunately",
  "Instead",
  "Therefore",
  "Furthermore",
  "Overall",
  "Ultimately",
  "Notably",
  "Historically",
  "Additionally",
  "Consequently",
  "In practice",
  "In addition",
  "In fact",
  "For example",
  "For instance",
  "On the other hand",
  "After all",
  "Of course",
  "As a result"
];
var INTRO_COMMA_RE = new RegExp(
  `(?:^|(?<=[.!?\\n][ \\t]*))(${INTRO_PHRASES.join("|")})(,)(?=[ \\t]+[A-Za-z])`,
  "g"
);
var COMPOUND_COMMA_RE = /(,)([ \t]+(?:and|but|so|yet)[ \t]+[A-Za-z])/g;
var NONRESTRICTIVE_COMMA_RE = /(,)([ \t]+(?:which|who)[ \t]+[^,.;!?\n]{4,60},)/g;
var CONTRACTION_RE = /\b(don['\u2019]t|doesn['\u2019]t|didn['\u2019]t|can['\u2019]t|won['\u2019]t|isn['\u2019]t|aren['\u2019]t|wasn['\u2019]t|weren['\u2019]t|haven['\u2019]t|hasn['\u2019]t|hadn['\u2019]t|wouldn['\u2019]t|couldn['\u2019]t|shouldn['\u2019]t|it['\u2019]s|that['\u2019]s|there['\u2019]s|here['\u2019]s|what['\u2019]s|let['\u2019]s|you['\u2019]re|we['\u2019]re|they['\u2019]re|I['\u2019]m|I['\u2019]ve|we['\u2019]ve|you['\u2019]ve|they['\u2019]ve)\b/gi;
var HYPHEN_COMPOUND_RE = /\b(well-known|real-time|open-source|client-side|server-side|end-to-end|high-level|low-level|long-term|short-term|built-in|up-to-date|fast-paced|user-friendly|production-ready|zero-dependency|peer-reviewed|self-hosted|side-by-side|one-click|full-stack|first-class|hands-on|large-scale|fine-tuned|word-level|character-level|cross-platform|out-of-the-box)\b/gi;
var COMMA_SPLICE_RE = /([a-z]{3,})(\.[ \t]+)(It|We|This|They|You|That|There|He|She|However)\b/g;
var UNNECESSARY_COMMA_RE = /\b([a-z]{5,})([ \t]+)(because|that)\b/g;
var SEMICOLON_RE = /(;)([ \t]+[a-z])/g;
var COLON_SLIP_RE = /(:)([ \t]+)([a-z][a-z]{3,})/g;
function overlapsLocked(start, end, locked) {
  return locked.some((range) => start < range.end && end > range.start);
}
function clampProb(value) {
  return Math.min(1, Math.max(0, value));
}
function collectPunctuationEdits(spans, rng, rateMultiplier, heuristicProbability, lockedRanges) {
  const edits = [];
  const workingLocked = [...lockedRanges];
  const tryPush = (edit) => {
    if (overlapsLocked(edit.origStart, edit.origEnd, workingLocked)) {
      return;
    }
    workingLocked.push({ start: edit.origStart, end: edit.origEnd });
    edits.push(edit);
  };
  for (const span of spans) {
    if (span.protected) {
      continue;
    }
    if (rateMultiplier > 0) {
      const introProb = clampProb(0.32 * rateMultiplier);
      INTRO_COMMA_RE.lastIndex = 0;
      let match;
      while ((match = INTRO_COMMA_RE.exec(span.text)) !== null) {
        if (rng() >= introProb) {
          continue;
        }
        const phrase = match[1];
        const start = span.start + match.index;
        const end = start + phrase.length + 1;
        tryPush({
          origStart: start,
          origEnd: end,
          original: `${phrase},`,
          replacement: phrase,
          category: "punctuation",
          operation: "missing-intro-comma",
          attributionKind: "paper",
          citation: "Lunsford & Lunsford (2008) \xB7 Top-20 #2",
          probability: Number(introProb.toFixed(3))
        });
      }
      const apostropheProb = clampProb(0.24 * rateMultiplier);
      CONTRACTION_RE.lastIndex = 0;
      while ((match = CONTRACTION_RE.exec(span.text)) !== null) {
        if (rng() >= apostropheProb) {
          continue;
        }
        const original = match[0];
        const replacement = original.replace(/['\u2019]/g, "");
        const start = span.start + match.index;
        tryPush({
          origStart: start,
          origEnd: start + original.length,
          original,
          replacement,
          category: "punctuation",
          operation: "dropped-apostrophe",
          attributionKind: "paper",
          citation: "Lunsford & Lunsford (2008) \xB7 Top-20 #14",
          probability: Number(apostropheProb.toFixed(3))
        });
      }
      const compoundProb = clampProb(0.22 * rateMultiplier);
      COMPOUND_COMMA_RE.lastIndex = 0;
      while ((match = COMPOUND_COMMA_RE.exec(span.text)) !== null) {
        if (rng() >= compoundProb) {
          continue;
        }
        const start = span.start + match.index;
        const tail = match[2];
        const nextWordMatch = /^\s+[A-Za-z]+/.exec(tail);
        if (!nextWordMatch) {
          continue;
        }
        const original = `,${nextWordMatch[0]}`;
        const replacement = nextWordMatch[0];
        tryPush({
          origStart: start,
          origEnd: start + original.length,
          original,
          replacement,
          category: "punctuation",
          operation: "missing-compound-comma",
          attributionKind: "paper",
          citation: "Lunsford & Lunsford (2008) \xB7 Top-20 #13",
          probability: Number(compoundProb.toFixed(3))
        });
      }
      const nonrestrictiveProb = clampProb(0.2 * rateMultiplier);
      NONRESTRICTIVE_COMMA_RE.lastIndex = 0;
      while ((match = NONRESTRICTIVE_COMMA_RE.exec(span.text)) !== null) {
        if (rng() >= nonrestrictiveProb) {
          continue;
        }
        const start = span.start + match.index;
        const tail = match[2];
        const leadMatch = /^\s+(?:which|who)/.exec(tail);
        if (!leadMatch) {
          continue;
        }
        const original = `,${leadMatch[0]}`;
        const replacement = leadMatch[0];
        tryPush({
          origStart: start,
          origEnd: start + original.length,
          original,
          replacement,
          category: "punctuation",
          operation: "missing-nonrestrictive-comma",
          attributionKind: "paper",
          citation: "Lunsford & Lunsford (2008) \xB7 Top-20 #11",
          probability: Number(nonrestrictiveProb.toFixed(3))
        });
      }
      const hyphenProb = clampProb(0.26 * rateMultiplier);
      HYPHEN_COMPOUND_RE.lastIndex = 0;
      while ((match = HYPHEN_COMPOUND_RE.exec(span.text)) !== null) {
        if (rng() >= hyphenProb) {
          continue;
        }
        const original = match[0];
        const replacement = original.replace(/-/g, " ");
        const start = span.start + match.index;
        tryPush({
          origStart: start,
          origEnd: start + original.length,
          original,
          replacement,
          category: "punctuation",
          operation: "hyphen-slip",
          attributionKind: "paper",
          citation: "Lunsford & Lunsford (2008) \xB7 Top-20 #19",
          probability: Number(hyphenProb.toFixed(3))
        });
      }
      const spliceProb = clampProb(0.11 * rateMultiplier);
      COMMA_SPLICE_RE.lastIndex = 0;
      while ((match = COMMA_SPLICE_RE.exec(span.text)) !== null) {
        if (rng() >= spliceProb) {
          continue;
        }
        const prevWord = match[1];
        const sep = match[2];
        const nextWord = match[3];
        const start = span.start + match.index + prevWord.length;
        const original = `${sep}${nextWord}`;
        const replacement = `, ${nextWord.toLowerCase()}`;
        tryPush({
          origStart: start,
          origEnd: start + original.length,
          original,
          replacement,
          category: "punctuation",
          operation: "comma-splice",
          attributionKind: "paper",
          citation: "Lunsford & Lunsford (2008) \xB7 Top-20 #16",
          probability: Number(spliceProb.toFixed(3))
        });
      }
      const unnecessaryProb = clampProb(0.08 * rateMultiplier);
      UNNECESSARY_COMMA_RE.lastIndex = 0;
      while ((match = UNNECESSARY_COMMA_RE.exec(span.text)) !== null) {
        if (rng() >= unnecessaryProb) {
          continue;
        }
        const word = match[1];
        const space = match[2];
        const conj = match[3];
        const start = span.start + match.index;
        const original = `${word}${space}${conj}`;
        const replacement = `${word},${space}${conj}`;
        tryPush({
          origStart: start,
          origEnd: start + original.length,
          original,
          replacement,
          category: "punctuation",
          operation: "unnecessary-comma",
          attributionKind: "paper",
          citation: "Lunsford & Lunsford (2008) \xB7 Top-20 #7",
          probability: Number(unnecessaryProb.toFixed(3))
        });
      }
    }
    if (heuristicProbability > 0) {
      SEMICOLON_RE.lastIndex = 0;
      let match;
      while ((match = SEMICOLON_RE.exec(span.text)) !== null) {
        if (rng() >= heuristicProbability) {
          continue;
        }
        const start = span.start + match.index;
        tryPush({
          origStart: start,
          origEnd: start + 1,
          original: ";",
          replacement: ",",
          category: "punctuation",
          operation: "semicolon-downgrade",
          attributionKind: "heuristic",
          citation: "punctuation heuristic \xB7 semicolon downgrade",
          probability: Number(heuristicProbability.toFixed(3))
        });
      }
      const colonProb = clampProb(heuristicProbability * 0.65);
      COLON_SLIP_RE.lastIndex = 0;
      while ((match = COLON_SLIP_RE.exec(span.text)) !== null) {
        if (rng() >= colonProb) {
          continue;
        }
        const colon = match[1];
        const space = match[2];
        const word = match[3];
        const start = span.start + match.index;
        const original = `${colon}${space}${word}`;
        const replacement = `${colon}${space}${word[0].toUpperCase()}${word.slice(1)}`;
        tryPush({
          origStart: start,
          origEnd: start + original.length,
          original,
          replacement,
          category: "punctuation",
          operation: "colon-slip",
          attributionKind: "heuristic",
          citation: "punctuation heuristic \xB7 colon capitalization slip",
          probability: Number(colonProb.toFixed(3))
        });
      }
    }
  }
  return edits;
}

// src/core/shield.ts
var FENCE_OPEN_RE = /^ {0,3}(`{3,}|~{3,})/;
var TABLE_DELIMITER_RE = /^\s*\|?(?:\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/;
var LINE_PREFIX_RE = /^(?:\s*(?:>+[ \t]*)+|\s*#{1,6}[ \t]+|\s*(?:[-*+]|\d+[.)])[ \t]+)/;
var INLINE_PATTERNS = [
  { re: /https?:\/\/[^\s<>[\]"']+/g, reason: "url" },
  {
    re: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
    reason: "email"
  },
  {
    re: /<\/?[A-Za-z][A-Za-z0-9-]*(?:\s+[^<>]*)?\/?>/g,
    reason: "html-tag"
  },
  {
    re: /(?:\.\.?\/)[A-Za-z0-9._-]+(?:\/[A-Za-z0-9._-]+)*/g,
    reason: "file-path"
  },
  {
    re: /(?:^|(?<=[\s(["']))\/[A-Za-z0-9._-]+(?:\/[A-Za-z0-9._-]+)+/g,
    reason: "file-path"
  },
  {
    re: /\b[A-Za-z0-9_-]+(?:\/[A-Za-z0-9._-]+)+\.[A-Za-z0-9]{1,8}\b/g,
    reason: "file-path"
  },
  {
    re: /\b[A-Za-z0-9_-]+(?:\/[A-Za-z0-9._-]+){2,}\b/g,
    reason: "file-path"
  },
  {
    re: /\b[A-Za-z]:\\[^\s<>"]+/g,
    reason: "file-path"
  },
  {
    re: /(?<![A-Za-z0-9._%+-])@[A-Za-z0-9_][A-Za-z0-9_-]*/g,
    reason: "mention"
  },
  {
    re: /(?<![A-Za-z0-9_#])#[A-Za-z][A-Za-z0-9_-]*/g,
    reason: "hashtag"
  }
];
function trimUrlTrailingPunctuation(raw) {
  let end = raw.length;
  while (end > 0) {
    const ch = raw[end - 1];
    if (ch && ".,;:!?".includes(ch)) {
      end -= 1;
      continue;
    }
    if (ch === ")") {
      const openCount = (raw.slice(0, end).match(/\(/g) ?? []).length;
      const closeCount = (raw.slice(0, end).match(/\)/g) ?? []).length;
      if (closeCount > openCount) {
        end -= 1;
        continue;
      }
    }
    break;
  }
  return end;
}
function collectInlineProtectedRanges(line, lineOffset, bodyStart, isTableRow, out) {
  const codeRanges = [];
  let idx = bodyStart;
  while (idx < line.length) {
    if (line[idx] === "`") {
      let tickCount = 0;
      while (idx + tickCount < line.length && line[idx + tickCount] === "`") {
        tickCount += 1;
      }
      const closer = "`".repeat(tickCount);
      const closeIdx = line.indexOf(closer, idx + tickCount);
      if (closeIdx !== -1) {
        const end = closeIdx + tickCount;
        codeRanges.push([idx, end]);
        out.push({
          start: lineOffset + idx,
          end: lineOffset + end,
          reason: "inline-code"
        });
        idx = end;
        continue;
      }
      idx += tickCount;
      continue;
    }
    idx += 1;
  }
  const insideCode = (pos) => codeRanges.some(([s, e]) => pos >= s && pos < e);
  const linkRe = /(!?\[)([^\]]+)(\]\((?:[^()\n]|\([^()\n]*\))+\))/g;
  linkRe.lastIndex = bodyStart;
  let linkMatch;
  while ((linkMatch = linkRe.exec(line)) !== null) {
    if (insideCode(linkMatch.index)) {
      continue;
    }
    const openTok = linkMatch[1];
    const labelTok = linkMatch[2];
    const closeTok = linkMatch[3];
    const openStart = linkMatch.index;
    const openEnd = openStart + openTok.length;
    const closeStart = openEnd + labelTok.length;
    const closeEnd = closeStart + closeTok.length;
    out.push({
      start: lineOffset + openStart,
      end: lineOffset + openEnd,
      reason: "markdown-link-syntax"
    });
    out.push({
      start: lineOffset + closeStart,
      end: lineOffset + closeEnd,
      reason: "markdown-link-target"
    });
  }
  if (isTableRow) {
    for (let i = bodyStart; i < line.length; i += 1) {
      if (line[i] === "|" && !insideCode(i)) {
        out.push({
          start: lineOffset + i,
          end: lineOffset + i + 1,
          reason: "table-pipe"
        });
      }
    }
  }
  for (const { re, reason } of INLINE_PATTERNS) {
    re.lastIndex = bodyStart;
    let match;
    while ((match = re.exec(line)) !== null) {
      if (insideCode(match.index)) {
        continue;
      }
      const matchLen = reason === "url" ? trimUrlTrailingPunctuation(match[0]) : match[0].length;
      if (matchLen <= 0) {
        continue;
      }
      out.push({
        start: lineOffset + match.index,
        end: lineOffset + match.index + matchLen,
        reason
      });
    }
  }
}
function segmentProse(input) {
  if (input.length === 0) {
    return [];
  }
  const protectedRanges = [];
  const lineRe = /[^\n]*\n|[^\n]+/g;
  let lineMatch;
  let activeFenceChar = null;
  let activeFenceLen = 0;
  let prevLineBlank = true;
  let inIndentedCode = false;
  while ((lineMatch = lineRe.exec(input)) !== null) {
    const rawLine = lineMatch[0];
    const lineOffset = lineMatch.index;
    const hasNewline = rawLine.endsWith("\n");
    const line = hasNewline ? rawLine.slice(0, -1) : rawLine;
    const isBlank = line.trim().length === 0;
    if (activeFenceChar !== null) {
      protectedRanges.push({
        start: lineOffset,
        end: lineOffset + rawLine.length,
        reason: "fenced-code"
      });
      const closeMatch = FENCE_OPEN_RE.exec(line);
      if (closeMatch && closeMatch[1][0] === activeFenceChar && closeMatch[1].length >= activeFenceLen && line.slice(closeMatch[0].length).trim().length === 0) {
        activeFenceChar = null;
        activeFenceLen = 0;
      }
      prevLineBlank = false;
      inIndentedCode = false;
      continue;
    }
    const fenceOpen = FENCE_OPEN_RE.exec(line);
    if (fenceOpen) {
      activeFenceChar = fenceOpen[1][0];
      activeFenceLen = fenceOpen[1].length;
      protectedRanges.push({
        start: lineOffset,
        end: lineOffset + rawLine.length,
        reason: "fenced-code"
      });
      prevLineBlank = false;
      inIndentedCode = false;
      continue;
    }
    if (isBlank) {
      prevLineBlank = true;
      continue;
    }
    const isIndented = /^(?: {4}|\t)/.test(line);
    if (isIndented && (prevLineBlank || inIndentedCode)) {
      inIndentedCode = true;
      prevLineBlank = false;
      protectedRanges.push({
        start: lineOffset,
        end: lineOffset + rawLine.length,
        reason: "indented-code"
      });
      continue;
    }
    inIndentedCode = false;
    prevLineBlank = false;
    if (TABLE_DELIMITER_RE.test(line)) {
      protectedRanges.push({
        start: lineOffset,
        end: lineOffset + rawLine.length,
        reason: "table-delimiter"
      });
      continue;
    }
    let bodyStart = 0;
    const prefixMatch = LINE_PREFIX_RE.exec(line);
    if (prefixMatch) {
      bodyStart = prefixMatch[0].length;
      protectedRanges.push({
        start: lineOffset,
        end: lineOffset + bodyStart,
        reason: "markdown-prefix"
      });
    }
    const pipeCount = (line.match(/\|/g) ?? []).length;
    const isTableRow = line.trimStart().startsWith("|") || pipeCount >= 2;
    collectInlineProtectedRanges(
      line,
      lineOffset,
      bodyStart,
      isTableRow,
      protectedRanges
    );
  }
  protectedRanges.sort((a, b) => a.start - b.start || b.end - a.end);
  const merged = [];
  for (const range of protectedRanges) {
    const prev = merged[merged.length - 1];
    if (!prev || range.start > prev.end) {
      merged.push({ ...range });
    } else if (range.end > prev.end) {
      prev.end = range.end;
    }
  }
  const spans = [];
  let cursor = 0;
  for (const range of merged) {
    if (range.start > cursor) {
      spans.push({
        start: cursor,
        end: range.start,
        text: input.slice(cursor, range.start),
        protected: false
      });
    }
    spans.push({
      start: range.start,
      end: range.end,
      text: input.slice(range.start, range.end),
      protected: true,
      reason: range.reason
    });
    cursor = range.end;
  }
  if (cursor < input.length) {
    spans.push({
      start: cursor,
      end: input.length,
      text: input.slice(cursor),
      protected: false
    });
  }
  return spans;
}

// src/core/qwerty.ts
var QWERTY_COORDS = {
  q: [0, 0],
  w: [1, 0],
  e: [2, 0],
  r: [3, 0],
  t: [4, 0],
  y: [5, 0],
  u: [6, 0],
  i: [7, 0],
  o: [8, 0],
  p: [9, 0],
  a: [0.25, 1],
  s: [1.25, 1],
  d: [2.25, 1],
  f: [3.25, 1],
  g: [4.25, 1],
  h: [5.25, 1],
  j: [6.25, 1],
  k: [7.25, 1],
  l: [8.25, 1],
  z: [0.75, 2],
  x: [1.75, 2],
  c: [2.75, 2],
  v: [3.75, 2],
  b: [4.75, 2],
  n: [5.75, 2],
  m: [6.75, 2]
};
var NEIGHBOR_TABLE = {};
for (const [keyA, [ax, ay]] of Object.entries(QWERTY_COORDS)) {
  const weighted = [];
  for (const [keyB, [bx, by]] of Object.entries(QWERTY_COORDS)) {
    if (keyA === keyB) {
      continue;
    }
    const dist = Math.hypot(ax - bx, ay - by);
    if (dist <= 1.65) {
      weighted.push({ key: keyB, weight: 1 / (dist * dist) });
    }
  }
  NEIGHBOR_TABLE[keyA] = weighted;
}
function sampleQwertyNeighbor(ch, rng) {
  const lower = ch.toLowerCase();
  const candidates = NEIGHBOR_TABLE[lower];
  if (!candidates || candidates.length === 0) {
    return ch;
  }
  let total = 0;
  for (const entry of candidates) {
    total += entry.weight;
  }
  let roll = rng() * total;
  for (const entry of candidates) {
    roll -= entry.weight;
    if (roll <= 0) {
      return entry.key;
    }
  }
  return candidates[candidates.length - 1].key;
}

// src/core/typos.ts
var POLLOCK_ZAMORA_FIRST_LETTER_RATE = 0.033;
var ATTESTED_MIX_WEIGHT = 0.9;
var WORD_RE2 = /(?<![A-Za-z'\u2018\u2019])\b[A-Za-z]{2,}\b(?![A-Za-z'\u2018\u2019])/g;
function overlapsLocked2(start, end, locked) {
  return locked.some((range) => start < range.end && end > range.start);
}
function sampleWeightedVariant(variants, rng) {
  let total = 0;
  for (const [, count] of variants) {
    total += count;
  }
  let roll = rng() * total;
  for (const entry of variants) {
    roll -= entry[1];
    if (roll <= 0) {
      return entry;
    }
  }
  return variants[variants.length - 1];
}
function expectedMotorEditDistance(corpus) {
  const { substitution, omission, transposition, insertion } = corpus.operationWeights;
  const total = substitution + omission + transposition + insertion || 1;
  return (substitution + omission + insertion + 2 * transposition) / total;
}
function expectedWordEditDistance(lower, corpus, motorExpected) {
  const entries = corpus.words[lower];
  if (!entries || entries.length === 0) {
    return motorExpected;
  }
  const sameFirst = entries.filter(([variant]) => variant[0] === lower[0]);
  if (sameFirst.length === 0) {
    return motorExpected;
  }
  let totalWeight = 0;
  let weightedDist = 0;
  for (const [variant, count] of sameFirst) {
    totalWeight += count;
    weightedDist += count * levenshteinDistance(lower, variant);
  }
  const attestedMean = weightedDist / totalWeight;
  return ATTESTED_MIX_WEIGHT * attestedMean + (1 - ATTESTED_MIX_WEIGHT) * motorExpected;
}
function sampleOperation(weights, rng) {
  const ops = [
    ["substitution", weights.substitution],
    ["omission", weights.omission],
    ["transposition", weights.transposition],
    ["insertion", weights.insertion]
  ];
  let total = 0;
  for (const [, w] of ops) {
    total += w;
  }
  let roll = rng() * (total || 1);
  for (const [op, w] of ops) {
    roll -= w;
    if (roll <= 0) {
      return op;
    }
  }
  return "substitution";
}
function applyMotorSlip(lower, allowFirstLetter, weights, rng) {
  const len = lower.length;
  if (len < 2) {
    return null;
  }
  let op = sampleOperation(weights, rng);
  if (allowFirstLetter) {
    if (op === "omission" && len < 3) {
      op = "substitution";
    }
    if (op === "transposition" && lower[0] === lower[1]) {
      op = "substitution";
    }
    if (op === "substitution") {
      const replacement = sampleQwertyNeighbor(lower[0], rng);
      if (replacement !== lower[0]) {
        return { typo: replacement + lower.slice(1), operation: "substitution" };
      }
      return null;
    }
    if (op === "omission") {
      const typo = lower.slice(1);
      if (typo[0] !== lower[0]) {
        return { typo, operation: "omission" };
      }
      const replacement = sampleQwertyNeighbor(lower[0], rng);
      return replacement !== lower[0] ? { typo: replacement + lower.slice(1), operation: "substitution" } : null;
    }
    if (op === "transposition") {
      return {
        typo: lower[1] + lower[0] + lower.slice(2),
        operation: "transposition"
      };
    }
    const inserted = sampleQwertyNeighbor(lower[0], rng);
    if (inserted !== lower[0]) {
      return { typo: inserted + lower, operation: "insertion" };
    }
    return null;
  }
  if (op === "transposition" && len < 3) {
    op = "substitution";
  }
  if (op === "omission" && len < 3) {
    op = "substitution";
  }
  if (op === "transposition") {
    const validPositions = [];
    for (let i = 1; i < len - 1; i += 1) {
      if (lower[i] !== lower[i + 1]) {
        validPositions.push(i);
      }
    }
    if (validPositions.length > 0) {
      const idx2 = validPositions[Math.floor(rng() * validPositions.length)];
      return {
        typo: lower.slice(0, idx2) + lower[idx2 + 1] + lower[idx2] + lower.slice(idx2 + 2),
        operation: "transposition"
      };
    }
    op = "substitution";
  }
  if (op === "omission") {
    const idx2 = 1 + Math.floor(rng() * (len - 1));
    return {
      typo: lower.slice(0, idx2) + lower.slice(idx2 + 1),
      operation: "omission"
    };
  }
  if (op === "insertion") {
    const anchorIdx = Math.floor(rng() * len);
    const neighbor2 = sampleQwertyNeighbor(lower[anchorIdx], rng);
    const insertAt = anchorIdx + 1;
    return {
      typo: lower.slice(0, insertAt) + neighbor2 + lower.slice(insertAt),
      operation: "insertion"
    };
  }
  const idx = 1 + Math.floor(rng() * (len - 1));
  const neighbor = sampleQwertyNeighbor(lower[idx], rng);
  if (neighbor === lower[idx]) {
    return null;
  }
  return {
    typo: lower.slice(0, idx) + neighbor + lower.slice(idx + 1),
    operation: "substitution"
  };
}
function collectSpellingEdits(spans, rng, targetUer, lockedRanges, corpus) {
  if (targetUer <= 0) {
    return [];
  }
  const tokens = [];
  let mutableCharCount = 0;
  for (const span of spans) {
    if (span.protected) {
      continue;
    }
    mutableCharCount += span.text.length;
    WORD_RE2.lastIndex = 0;
    let match;
    while ((match = WORD_RE2.exec(span.text)) !== null) {
      const word = match[0];
      const start = span.start + match.index;
      const end = start + word.length;
      if (overlapsLocked2(start, end, lockedRanges)) {
        continue;
      }
      tokens.push({
        word,
        lower: word.toLowerCase(),
        start,
        end
      });
    }
  }
  if (tokens.length === 0 || mutableCharCount === 0) {
    return [];
  }
  const eligibleWordChars = tokens.reduce((acc, tok) => acc + tok.word.length, 0);
  const charScale = Math.min(1.6, mutableCharCount / Math.max(1, eligibleWordChars));
  const motorExpected = expectedMotorEditDistance(corpus);
  const edits = [];
  for (const tok of tokens) {
    const expectedDist = expectedWordEditDistance(tok.lower, corpus, motorExpected);
    const triggerProb = Math.min(
      0.65,
      targetUer * tok.word.length * charScale / Math.max(1, expectedDist)
    );
    if (rng() >= triggerProb) {
      continue;
    }
    const allowFirstLetter = rng() < POLLOCK_ZAMORA_FIRST_LETTER_RATE;
    const attestedEntries = corpus.words[tok.lower];
    if (attestedEntries && attestedEntries.length > 0) {
      const filtered = attestedEntries.filter(
        ([variant]) => allowFirstLetter ? variant[0] !== tok.lower[0] : variant[0] === tok.lower[0]
      );
      if (filtered.length > 0 && (allowFirstLetter || rng() < ATTESTED_MIX_WEIGHT)) {
        const [variant, count] = sampleWeightedVariant(filtered, rng);
        const totalForWord = filtered.reduce((acc, [, c]) => acc + c, 0);
        const replacement2 = matchCasing(tok.word, variant);
        if (replacement2 !== tok.word) {
          edits.push({
            origStart: tok.start,
            origEnd: tok.end,
            original: tok.word,
            replacement: replacement2,
            category: "spelling",
            operation: "attested-typo",
            attributionKind: "paper",
            citation: allowFirstLetter ? "Hagiwara & Mita (2020) \xB7 Pollock & Zamora (1983) 3.3% cap" : "Hagiwara & Mita (2020) \xB7 GitHub Typo Corpus",
            probability: Number(
              (triggerProb * (count / Math.max(1, totalForWord))).toFixed(4)
            )
          });
          continue;
        }
      }
    }
    const motorResult = applyMotorSlip(
      tok.lower,
      allowFirstLetter,
      corpus.operationWeights,
      rng
    );
    if (!motorResult) {
      continue;
    }
    const replacement = matchCasing(tok.word, motorResult.typo);
    if (replacement === tok.word) {
      continue;
    }
    edits.push({
      origStart: tok.start,
      origEnd: tok.end,
      original: tok.word,
      replacement,
      category: "spelling",
      operation: motorResult.operation,
      attributionKind: "paper",
      citation: allowFirstLetter ? "Kukich (1992) \xB7 Pollock & Zamora (1983) 3.3% cap" : "Kukich (1992) \xB7 Damerau (1964) QWERTY motor slip",
      probability: Number(triggerProb.toFixed(4))
    });
  }
  return edits;
}

// src/core/pipeline.ts
var DEFAULT_SEED = 1337;
function countWords(text) {
  const matches = text.match(/\b[A-Za-z0-9']+\b/g);
  return matches ? matches.length : 0;
}
function acceptNonOverlapping(candidates, locked, accepted) {
  const sorted = [...candidates].sort(
    (a, b) => a.origStart - b.origStart || a.origEnd - b.origEnd
  );
  for (const edit of sorted) {
    if (edit.original === edit.replacement || edit.replacement.length === 0) {
      continue;
    }
    const overlaps = locked.some(
      (range) => edit.origStart < range.end && edit.origEnd > range.start
    );
    if (overlaps) {
      continue;
    }
    locked.push({ start: edit.origStart, end: edit.origEnd });
    accepted.push(edit);
  }
}
function runPipeline(input, options, corpus) {
  const level = options.level ?? DEFAULT_PRESET;
  const preset = PRESETS[level];
  const seed = normalizeSeed(options.seed ?? DEFAULT_SEED);
  const toggles = {
    spelling: options.toggles?.spelling ?? DEFAULT_TOGGLES.spelling,
    punctuation: options.toggles?.punctuation ?? DEFAULT_TOGGLES.punctuation,
    aiTells: options.toggles?.aiTells ?? DEFAULT_TOGGLES.aiTells
  };
  const spans = segmentProse(input);
  const wordCount = countWords(input);
  const mutableCharCount = spans.filter((span) => !span.protected).reduce((acc, span) => acc + span.text.length, 0);
  if (!toggles.spelling && !toggles.punctuation && !toggles.aiTells) {
    return {
      input,
      output: input,
      seed,
      level,
      toggles,
      edits: [],
      stats: {
        editCount: 0,
        mistakeCount: 0,
        aiTellCount: 0,
        wordCount,
        mutableCharCount,
        stage4LevenshteinDistance: 0,
        stage4Uer: 0,
        stage4WordEdits: 0,
        stage4FirstLetterEdits: 0
      }
    };
  }
  const locked = [];
  const accepted = [];
  if (toggles.aiTells) {
    const aiRng = createRng((seed ^ 608135816) >>> 0);
    const aiEdits = collectAiTellEdits(
      spans,
      aiRng,
      preset.aiTellProbability,
      preset.formattingHeuristicProbability
    );
    acceptNonOverlapping(aiEdits, locked, accepted);
  }
  if (toggles.punctuation) {
    const punctRng = createRng((seed ^ 2242054355) >>> 0);
    const punctEdits = collectPunctuationEdits(
      spans,
      punctRng,
      preset.punctuationRateMultiplier,
      preset.punctuationHeuristicProbability,
      locked
    );
    acceptNonOverlapping(punctEdits, locked, accepted);
  }
  if (toggles.spelling) {
    const spellRng = createRng((seed ^ 320440878) >>> 0);
    const spellEdits = collectSpellingEdits(
      spans,
      spellRng,
      preset.targetUer,
      locked,
      corpus
    );
    acceptNonOverlapping(spellEdits, locked, accepted);
  }
  accepted.sort((a, b) => a.origStart - b.origStart);
  let output = "";
  let inputCursor = 0;
  const outputEdits = [];
  let stage4LevenshteinDistance = 0;
  let stage4WordEdits = 0;
  let stage4FirstLetterEdits = 0;
  for (const edit of accepted) {
    output += input.slice(inputCursor, edit.origStart);
    const outStart = output.length;
    output += edit.replacement;
    const outEnd = output.length;
    inputCursor = edit.origEnd;
    outputEdits.push({
      original: edit.original,
      replacement: edit.replacement,
      start: outStart,
      end: outEnd,
      category: edit.category,
      operation: edit.operation,
      attributionKind: edit.attributionKind,
      citation: edit.citation,
      probability: edit.probability,
      seed
    });
    if (edit.category === "spelling") {
      stage4WordEdits += 1;
      stage4LevenshteinDistance += levenshteinDistance(
        edit.original,
        edit.replacement
      );
      if (edit.original[0]?.toLowerCase() !== edit.replacement[0]?.toLowerCase()) {
        stage4FirstLetterEdits += 1;
      }
    }
  }
  output += input.slice(inputCursor);
  const stage4Uer = mutableCharCount > 0 ? stage4LevenshteinDistance / mutableCharCount : 0;
  const aiTellCount = outputEdits.filter(
    (edit) => edit.category === "ai-tell"
  ).length;
  const mistakeCount = outputEdits.length - aiTellCount;
  return {
    input,
    output,
    seed,
    level,
    toggles,
    edits: outputEdits,
    stats: {
      editCount: outputEdits.length,
      mistakeCount,
      aiTellCount,
      wordCount,
      mutableCharCount,
      stage4LevenshteinDistance,
      stage4Uer,
      stage4WordEdits,
      stage4FirstLetterEdits
    }
  };
}

// src/core/engine.ts
var TYPO_CORPUS = typo_corpus_default;
function humanize(input, options = {}) {
  return runPipeline(input, options, TYPO_CORPUS);
}

// src/cli/skill-entry.ts
var HELP_TEXT = `spell-ceck \u2014 deterministic reverse spell-check engine

Usage:
  node spell-ceck.mjs [options] < input.md
  node spell-ceck.mjs --input draft.md [options]

Options:
  --level <preset>     monday-9am | wednesday-2pm | friday-5pm (default: wednesday-2pm)
  --seed <integer>     Deterministic PRNG seed (default: 1337)
  --format <fmt>       text | json | diff (default: text)
  --input <path>       Read text from file instead of stdin
  --output <path>      Write output to file instead of stdout
  --no-spelling        Disable Stage 4 spelling typos
  --no-punctuation     Disable Stage 2 punctuation & micro-grammar slips
  --no-ai-tells        Disable Stage 1 AI-tell scrubbing
  -h, --help           Show this help message
`;
function parseArgs(argv) {
  const args = {
    level: DEFAULT_PRESET,
    seed: 1337,
    format: "text",
    toggles: {
      spelling: true,
      punctuation: true,
      aiTells: true
    },
    help: false
  };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "-h" || token === "--help") {
      args.help = true;
      continue;
    }
    if (token === "--no-spelling") {
      args.toggles.spelling = false;
      continue;
    }
    if (token === "--no-punctuation") {
      args.toggles.punctuation = false;
      continue;
    }
    if (token === "--no-ai-tells") {
      args.toggles.aiTells = false;
      continue;
    }
    if (token === "--level") {
      const value = argv[++i];
      if (!value || !PRESET_ORDER.includes(value)) {
        throw new Error(
          `Invalid --level "${value ?? ""}". Expected one of: ${PRESET_ORDER.join(", ")}`
        );
      }
      args.level = value;
      continue;
    }
    if (token === "--seed") {
      const value = argv[++i];
      const parsed = Number(value);
      if (!value || !Number.isFinite(parsed) || !Number.isInteger(parsed)) {
        throw new Error(`Invalid --seed "${value ?? ""}". Expected an integer.`);
      }
      args.seed = parsed;
      continue;
    }
    if (token === "--format") {
      const value = argv[++i];
      if (value !== "text" && value !== "json" && value !== "diff") {
        throw new Error(
          `Invalid --format "${value ?? ""}". Expected text, json, or diff.`
        );
      }
      args.format = value;
      continue;
    }
    if (token === "--input") {
      const value = argv[++i];
      if (!value) {
        throw new Error("Missing path after --input.");
      }
      args.inputPath = value;
      continue;
    }
    if (token === "--output") {
      const value = argv[++i];
      if (!value) {
        throw new Error("Missing path after --output.");
      }
      args.outputPath = value;
      continue;
    }
    throw new Error(`Unknown option: ${token}`);
  }
  return args;
}
function formatDiffOutput(result) {
  const lines = [
    `--- original`,
    `+++ humanized (level=${result.level} seed=${result.seed} edits=${result.stats.editCount} mistakes=${result.stats.mistakeCount} ai-tells=${result.stats.aiTellCount})`
  ];
  const origLines = result.input.split("\n");
  const outLines = result.output.split("\n");
  const maxLines = Math.max(origLines.length, outLines.length);
  for (let i = 0; i < maxLines; i += 1) {
    const before = origLines[i];
    const after = outLines[i];
    if (before === after) {
      lines.push(` ${before ?? ""}`);
    } else {
      if (before !== void 0) {
        lines.push(`-${before}`);
      }
      if (after !== void 0) {
        lines.push(`+${after}`);
      }
    }
  }
  if (result.edits.length > 0) {
    lines.push("");
    lines.push("Provenance:");
    for (const edit of result.edits) {
      lines.push(
        `  [${edit.start}:${edit.end}] ${JSON.stringify(edit.original)} -> ${JSON.stringify(edit.replacement)} (${edit.operation} | ${edit.citation} | p=${edit.probability})`
      );
    }
  }
  return `${lines.join("\n")}
`;
}
function main() {
  let parsed;
  try {
    parsed = parseArgs(process.argv.slice(2));
  } catch (err) {
    process.stderr.write(`${err.message}
`);
    return 1;
  }
  if (parsed.help) {
    process.stdout.write(HELP_TEXT);
    return 0;
  }
  let input;
  try {
    input = parsed.inputPath ? readFileSync(parsed.inputPath, "utf8") : readFileSync(0, "utf8");
  } catch (err) {
    process.stderr.write(`Failed to read input: ${err.message}
`);
    return 1;
  }
  const result = humanize(input, {
    level: parsed.level,
    seed: parsed.seed,
    toggles: parsed.toggles
  });
  let rendered;
  if (parsed.format === "json") {
    rendered = `${JSON.stringify(result, null, 2)}
`;
  } else if (parsed.format === "diff") {
    rendered = formatDiffOutput(result);
  } else {
    rendered = result.output;
  }
  if (parsed.outputPath) {
    writeFileSync(parsed.outputPath, rendered, "utf8");
  } else {
    process.stdout.write(rendered);
  }
  return 0;
}
process.exitCode = main();
