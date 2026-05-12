import React, { Component } from 'react'
// import { Howl } from 'howler'
import { data } from "../data/data"
import { shuffle } from "../util/helpers"

export function meta({}) {
  return [
    { title: "Fog Labs" },
    { name: "description", content: "Welcome to Fog Labs." },
  ];
}

export default function Home() {
  return <FullSite />
}

const ESC_KEY = 27;
const LEFT_KEY = 37;
const RIGHT_KEY = 39;

// with elastic IP, relative paths are filling host automatically
// const HOST = window.location.host;

const HOST = ''
// definitely works
// const HOST = 'http://foglabs.in';

const NUM_WORKS = 36;
const NUM_CHARS = 36;

// box categories (cat)
const CUSTOM = 0;
const MUSIC = 1;
const VIDEO = 3;
const DEV = 2;
const ART = 4;
const SECRET = 5;
const CURATE = 6;
const TIMELINE = 7;

const LEFT = 0
const UP = 1
const RIGHT = 2
const DOWN = 3

// box display types
const IMAGE = 0
const VIDEOPLAYER = 1

class App extends Component {
  constructor(props){
    super(props)
    this.state = {
      sceneEnabled: false,
    }

    this.handleSceneToggle=this.handleSceneToggle.bind(this);
    this.start3d=this.start3d.bind(this);
  }

  start3d(){
    this.setState({sceneEnabled: true})
    this.show3d()
  }

  hide3d(){
    let cont = document.getElementById("scene-container")
    cont.classList.add("hidden")
    cont.setAttribute("active", false)
  }

  show3d(){
    let cont = document.getElementById("scene-container")
    cont.classList.remove("hidden")
    cont.setAttribute("active", true)
  }

  handleSceneToggle(clearBigView){
    if(this.state.sceneEnabled){

      if(clearBigView){
        // workid was null, we're clearing
        this.show3d()
      } else {
        this.hide3d()
      }
    }
  }

  render() {
    console.log(HOST)
    return (
      <div className="container">
        <FullSite start3d={ this.start3d } handleSceneToggle={ this.handleSceneToggle } />
      </div>
    )
  }
}

function linkboxTitle(bigname, smallname) {
  return (
          <span className="linkbox-title center">
            <div className="lora linkbox-title-big">{ bigname }</div>
            <div className="lora linkbox-title-small">{ smallname }</div>
          </span>
        );
}

function LinkBox(props){
  let box_content;
  let linkbox_classes = 'linkbox';

  if(props.fog_logo) {

    box_content = (<img className="fog-labs-logo logo" src={"/foglogwhite.jpg"} />);
  } else if(props.alt_logo_url) {
    // this is little logo on bc gh links
    linkbox_classes += ' linkbox-logo'
    box_content = (<img className="logo alt-logo" src={ props.alt_logo_url } />);
  } else if(props.logo_url) {
    box_content = (<img className="logo" src={ props.logo_url } />);
  } else if(props.secret) {

    box_content = '';
    linkbox_classes += ' linkbox-secret'
  } else {

    linkbox_classes += ' linkbox-color'
    box_content = linkboxTitle(props.bigname,props.smallname);
  }

  let alt_link;
  if(props.alt_link_text && props.alt_link_url){
    alt_link = (
      <a className="alt-link" href={ props.alt_link_url }>
        { props.alt_link_text }
      </a>
    )
  }

  return (
    <div onClick={ props.onClick } className={ linkbox_classes }>
      { alt_link } 
      { box_content }
    </div>
  )
}

function Box (props){
  return (
    <div className="info-block">
      <a href={ props.link }>
        <div className="title">
          { props.title }
        </div>

        <div className="box-img-container">
          <div className="info">
            { props.body }
          </div>
          <img className="box-img" src={ props.img } />
        </div>
      </a>
    </div>
  )
}

function CubeDisplay(props) {
  let cubes = []
  console.log( 'no!' )
  props.cubes.forEach((cube, index) => {
      return cubes.push( <Cube playSound={ props.playSound } stopSound={ props.stopSound } index={ index } key={ index } link={ cube.link } img={ cube.img } title={ cube.title } /> )
    })
  
  return(
    <div className="cubes-container">
      <div className="go-back" onClick={ props.backButton } >Go Back</div>

      <div className="cubes">
        { cubes }
      </div>
    </div>
  )
}

function Cube(props){
  // get animation class from index
  let classes = "cube cube" + props.index
  let bImage = "url(" + props.img + ")"

  //  onMouseEnter={ () => props.playSound(index) } onMouseLeave={ () => props.stopSound(index) }
  return(
    <div onMouseEnter={ () => props.playSound(props.index) } onMouseLeave={ () => props.stopSound(props.index) } onClick={ () => window.location.href = props.link } className={ classes } >
      <div class="circle"></div>
      <div style={ {backgroundImage: bImage} } class="side front"></div>
      <div style={ {backgroundImage: bImage} } class="side back"></div>
      <div style={ {backgroundImage: bImage} } class="side right"></div>
      <div style={ {backgroundImage: bImage} } class="side left"></div>
      <div style={ {backgroundImage: bImage} } class="side top"></div>
      <div style={ {backgroundImage: bImage} } class="side bottom"></div>
    </div>
  )
}

function PleasantItem(props) {
  return (
    <a href={props.link} className={ "pleasant-item pleasant-item-" + props.pleasantType } style={ {backgroundImage: "url(" + props.img + ")"} } >
      <div className="lora pleasant-item-title">{ props.title }</div>
    </a>
  )
}

function Pleasant(props){

  let categoryName
  if(props.category < 5){
    categoryName = (
      <div>
        { props.categoryName(props.category) }
      </div>
    )
  }

  let topRow
  let bottomRow
  if(props.items){

    topRow = (
      <div className="pleasant-top">
        { props.items.slice(0,4).map( (item, i) => { return <PleasantItem pleasantType="top" index={ i } title={item.title} desc={item.desc} img={ item.img } link={item.link} /> } ) }
      </div>
    )

    bottomRow = (
      <div className="pleasant-bottom">
        { props.items.slice(4).map( (item, i) => { return <PleasantItem pleasantType="bottom" index={ i } title={item.title} desc={item.desc} img={ item.img } link={item.link} /> } ) }
      </div>
    )
  }

  return (
    <div className="pleasant-container">
        { categoryName }
        { topRow }
        { bottomRow }
    </div>
  )
}

function Showcase(props){
  let cases = props.items.map( (item, i) => (
    <ShowcaseItem 
      index={ i } 
      title={item.title} 
      desc={item.desc} 
      img={ item.img } 
      link={item.link} 
      aux_url={ item.aux_url } 
      display_type={ item.display_type } 
      isHighlighted={ i === props.highlightIndex } 
      setBigView={ props.setBigView } 
      handleShowcaseClick={ props.handleShowcaseClick } 
      handleShowcaseVideoClick={ props.handleShowcaseVideoClick } 
      isShowCaseActiveVideo={ props.showcaseActiveVideo == item.index }
    />
  ) )

  let bigHighlight
  if(props.bigHighlightItem){
    bigHighlight = (
      <BigHighlight 
        img={ props.bigHighlightItem.img } 
        link={ props.bigHighlightItem.link } 
        title={ props.bigHighlightItem.title }
      />
    )
  }
  return (
    <div className="showcase-container">

      { bigHighlight }
      <div className="showcase">
        { cases }
      </div>
    </div>
  )
}

function ShowcaseItem(props){
  let showcaseClass

  if(props.isHighlighted){
    showcaseClass = "showcase-item highlight"
  } else if(props.isBig){
    showcaseClass = "showcase-item-big"
  } else {
    showcaseClass = "showcase-item"
  }

  // showcaseClass += " showcase-item-animation-delay" + props.index
  // show full desc if highlighted or less than 120c har
  let desc
  if(props.desc){
    // desc = props.desc.length < 120 ? props.desc : props.desc.substr(0,120) + "..."

    // dont show desc here
    desc = ""
  }

  let title
  if(props.title){
    // fix yhoutube titles
    title = props.title.startsWith("Doctor Fog - ") ? props.title.replace("Doctor Fog - ", "") : props.title

    // more is too big for de box
    title = title.length > 22 ? title.substring(0, 22) + "..." : title
  }

  if( false && props.display_type == VIDEOPLAYER){

    let content, stylo
    // only show it when highlighted
    if(props.isHighlighted && props.isShowCaseActiveVideo){
      content = (
        <video width="1000" height="1000" controls className="showcase-item-video">
          <source src={ props.aux_url } type="video/mp4" />
        </video>
      )

      stylo = {}
    } else {
      content = (
        <div className="showcase-item-desc">
          <a href={ props.link } className="showcase-item-title lora">
            <div className="showcase-item-title-text">{ title }</div>
            <div className="showcase-item-gobutton lora">GO</div>
          </a>
          <div className="showcase-item-desc-text">{ desc }</div>
        </div>
      )

      stylo = {backgroundImage: "url(" + props.img + ")" }
    }

    return (
      <div onClick={ () => props.handleShowcaseVideoClick(props.index) } style={ stylo } className={ showcaseClass }>
        
        { content }
      </div>
    )
  } else {
    // IMAGE

    let thumb = props.img.replace(/https:\/\/s3.amazonaws.com\/fogtower\/(.*)\/(.*)\.(.*)/g, 'https://s3.amazonaws.com/fogtower/$1/thumbs/$2-thumb.$3')
    return (
      <a href={props.link} onClick={ () => props.handleShowcaseClick(props.index) } style={ {animationDelay: props.index*2 + "s", backgroundImage: "url(" + thumb + ")" } } className={ showcaseClass }>
        
        <div className="showcase-item-desc">
          <a href={ props.link } className="showcase-item-title lora">
            <div className="showcase-item-title-text">{ title }</div>
            <div className="showcase-item-gobutton lora">GO</div>
          </a>
          <div className="showcase-item-desc-text">{ desc }</div>
        </div>
      </a>
    )
  }

}

function BigHighlight(props){
  var clicky = () => {
    document.getElementById("big-highlight").classList.add("off")
    setTimeout(() => {
      document.getElementById("big-highlight-container").classList.add("hide")
    }, 1000)
  }

  return (
    <div id="big-highlight-container">
      <div id="big-highlight-close" onClick={ clicky }>X</div>

      <a href={ props.link }>
        <div style={ {backgroundImage: "url(" + props.img + ")"} } id="big-highlight">
          
          <span>{ props.title }</span>
        </div>
      </a>

      <div className="big-highlight-cover" />
    </div>
  )
}

class FullSite extends React.Component {
  constructor(props){
    super(props)
    this.state = {
      category: 0,
      boxes: [],
      secrets: [],
      aniblocks: [],

      bigView: null,
      showDesc: true,

      //list of box ids that will be spotlit in 
      showcaseItems: [],
      highlightIndex: 0,
      // should we animate
      showcaseRunning: true,
      showCaseRunningTimer: null,
      // wil be index of showcaseitem
      showcaseActiveVideo: null,

      bigHighlightItem: {
        img: "https://fogtower.s3.us-east-1.amazonaws.com/Music/ExciteO5-small.jpg",
        link: "https://foglabs.bandcamp.com/album/excite-o",
        title: "Coming May 22nd - Excite-O, the new album from Fog Labs"
        
      },

      cubeSounds: [],
      showPleasant: false
    }

    this.playSound=this.playSound.bind(this);
    this.stopSound=this.stopSound.bind(this);
    this.stopSounds=this.stopSounds.bind(this);

    this.highlightShowcaseItem=this.highlightShowcaseItem.bind(this);
    this.handleShowcaseClick=this.handleShowcaseClick.bind(this);
    this.handleShowcaseVideoClick=this.handleShowcaseVideoClick.bind(this);
    this.blockShowcase=this.blockShowcase.bind(this);

    // this.handlePath=this.handlePath.bind(this);

  }

  categoryName(cat){
    if(cat === MUSIC){
      return "Music"
    } else if (cat === VIDEO){
      return "Video"
    } else if (cat === DEV){
      return "Software"
    } else if (cat === ART){
      return "Art"
    }
  }

  blockShowcase(event){
    if(this.state.showcaseRunning){
      this.setState({showcaseRunning: false}, () => {

      //   const timer = setTimeout(() => {
      //     // tell the showcase to restart after 4s
      //     this.setState({showcaseRunning: true})

      //   }, 8000)
      //   return () => clearTimeout(timer)
      })
    }
  }

  highlightShowcaseItem(index){
    this.setState({highlightIndex: index})
  }

  // getBigHighlight(title){
  //   fetch(HOST + '/boxes?title=' + title).then(res => res.json()).then(
  //     (result) => {
  //       this.setState({
  //         bigHighlightItem: result[0]
  //       })
  //      },

  //     (error) => {
  //       console.log(error)
  //     }
  //   )
  // }

  handleShowcaseClick(index){
    if(index === null || this.state.bigView !== index){
      // disable showcase, set timer to turn back on after whatever
      this.setState({highlightIndex: index, bigView: index, showcaseRunning: false}, () => {
        // ey don do that!
        // document.documentElement.requestFullscreen()

        if(this.state.showCaseRunningTimer){
          // delete old one, were starting new
          clearTimeout( this.state.showCaseRunningTimer )
        }

        const timer = setTimeout(() => {

          this.setState({showcaseRunning: true})
        }, 10000)

        this.setState({showCaseRunningTimer: timer})
        // return () => clearTimeout(timer)
      })

      // this.highlightShowcaseItem(index)
    }
  }

  handleShowcaseVideoClick(index){
    this.setState({showcaseActiveVideo: index, highlightIndex: index})
  }

  componentWillMount(){
    
    // get freaky blocks
    this.getAniblocks(0);
    // get couple random boxes
    this.getShowcaseItems(0)

    // this.getBigHighlight("Shape Eater")
  }

  componentDidMount(){
    document.addEventListener("mousemove", this.blockShowcase, false)

    // this handles backbutton 
    window.addEventListener("popstate", this.handlePath, false)

    // run in case we navigated stragiht to a path other than root
    // this.handlePath()
  }

  // handlePath(){
  //   // console.log( 'just da dogg in me! ' )

  //   var url = window.location.toString()
  //   if( url.match(/\/cat\/\d/) ){
  //     var cat = parseInt( url[ url.lastIndexOf("/")+1, url.length-1 ] )

  //     // console.log( 'cat !', url.lastIndexOf("/") )
  //     if(cat > 0){
  //       console.log( 'i choose the cat! ', cat )
  //       this.chooseCat(cat)
  //     }  
  //   }
  // }

  componentWillUnmount(){
    document.removeEventListener("mousemove", this.blockShowcase, false)
  }

  startShowcase(){
    const timer = setInterval(() => {
  
      if(this.state.showcaseRunning){

        // increment sohwcaseindex
        let hi = this.state.highlightIndex < (this.state.showcaseItems.length-1) ? this.state.highlightIndex + 1 : 0

        // tell the highlight to change after 8s
        this.setState({highlightIndex: hi})  
      }

    }, 8000)
  }

  getShowcaseItems(num){
    var itemIds = shuffle(Object.keys(data))
    this.setState({
      showcaseItems: itemIds.slice(0,num).map((itemId) => data[itemId] )
    }, () => {
      // start highlight cycle
      this.startShowcase()
    })

    // fetch(HOST + '/rbox?num=' + num).then(res => res.json()).then(
    //   (result) => {
    //     this.setState({
    //       showcaseItems: result
    //     }, () => {
    //       // start highlight cycle
    //       this.startShowcase()
    //     })
    //    },

    //   (error) => {
    //     console.log(error)
    //   }
    // )
  }

  getSecret(){
    fetch(HOST + '/box').then(res => res.json()).then(
      (box) => {
        console.log(box)
        // set which css class this shit will get now, so it doesnt change
        box.animation_num = Math.floor(Math.random() * 10);
        let secrets = this.state.secrets.concat(box);
        this.setState({
          secrets: secrets
        });
       },

      (error) => {
        console.log(error)
     });
  }

  getAniblocks(num){
    let aniblocks = [];
    for(var i=0; i<num; i++){
      aniblocks.push( this.randomAniBlock(i) )
    }

    this.setState({
      aniblocks: aniblocks
    });
  }

  // view/design stuff
  randomAniBlock(i){
    return (
      <div style={ {backgroundColor: this.randomHexColor(255)} } key={i} className={ 'ani-block ' + this.randomColorSpeed() }></div>
    )
  }

  randomHexColor(max, grayScale=false){
    let r,g,b
    
    if(grayScale){
      r = Math.floor(Math.random()*max)
      return "#" + this.componentToHex(r) + this.componentToHex(r) + this.componentToHex(r)
    } else {
      r = Math.floor(Math.random()*max)/2
      g = Math.floor(Math.random()*max)/4
      b = Math.floor(Math.random()*max)
      return "#" + this.componentToHex(r) + this.componentToHex(g) + this.componentToHex(b)
    }
  }

  componentToHex(c) {
    c = c < 255 ? c : 255 
    var hex = c.toString(16)
    return hex.length == 1 ? "0" + hex : hex
  }

  randomColorSpeed(){
    // let with_height = Math.random() > 0.8 ? '-with-height' : ''
    let with_height = ''
    // ani-color' + Math.floor(Math.random() * 287)
    return 'ani-block-height ani-block-animation' + Math.floor(Math.random() * 6) + with_height
  }

  chooseCat(category, custom_url){
    // just navigate if custom
    if(category === CUSTOM){
      window.location.href = custom_url
    } else if(category === SECRET){
      this.getSecret()
    } else if(category !== this.state.category){
      console.log( 'setting category to ', category )
      this.setState({category: category, showPleasant: true})
      if(category != TIMELINE){
        this.getCat(category)
      }

      // window.history.pushState({}, "Fog Labs | " + this.categoryName(category), window.location.toString().replace(/cat\/\d/g, "") + "cat/" + category)
    }
  }

  getCat(category){
    var works = Object.values(data).filter((work) => work.cat === category)
    this.setState({ showcaseItems: works })
    // console.log(category)
    // fetch(HOST + '/boxes?cat=' + category).then(res => res.json()).then(
    //   (result) => {
    //     let workIds = Object.keys(result)

    //     this.setState({ showcaseItems: result }, () => {

    //       // check if we need to make players, AFTER getting da boxies
    //       // console.log( 'running after setstate' )
    //       if(this.state.category == CURATE){
    //         console.log( 'and its curate, sooo dont do anything' )
    //         return

    //         let showcaseItems = this.state.showcaseItems.slice(0,4)
    //         // console.log( "boxies", this.state.showcaseItems)

    //         let players = []
    //         let player
    //         for(var i=0; i<showcaseItems.length; i++){
    //           // push a player
    //           // player = new Howl({ src: [ showcaseItems[i].aux_url ] })
    //           player.load()
    //           // console.log( 'aux_url', showcaseItems[i].aux_url )
    //           players.push(  player )
    //         }

    //         // console.log( "players", players)
    //         this.setState({cubeSounds: players})
    //       }

    //     });
    //    },

    //   (error) => {
    //     console.log(error)
    //   }
    // )
  }

  showBoxes(){
    var boxes = this.state.boxes || {}
    // return boxes.map((box, box_index) => box ? <Box key={box_index} title={box.title} body={box.body} img={box.img} link={box.link} /> : "" );

    var boxKeys = Object.keys(boxes)
    return boxKeys.map((boxId, index) => {
      let box = boxes[ boxId ]
      if(box){
        return (
          <Work key={index}
            workId={ boxId }
            bigView={ this.state.bigView }
            setBigView={ this.setBigView }
            nextBigView={ this.nextBigView }
            prevBigView={ this.prevBigView }

            showDesc={ this.state.showDesc }
            toggleShowDesc={ this.toggleShowDesc }
            title={box.title}
            desc={box.body}
            img={box.img}
            link={box.link}
            // characters={this.showCharacters(chars)}
          />
        )
      }
    });
  }

  showSecrets(){
    return this.state.secrets.map((secret, secret_index) => secret ? <Secret key={secret_index} title={secret.title} body={secret.body} img={secret.img} link={secret.link} animation_num={ secret.animation_num } /> : "" );
  }

  stopSounds(){
    for(var i=0; i<this.state.cubeSounds.length; i++){
      this.state.cubeSounds[i].stop()
    }
  }

  playSound(index){
    this.stopSounds()
    if(this.state.cubeSounds[index]){
      this.state.cubeSounds[index].play()
    }
  }

  stopSound(index){
    if(this.state.cubeSounds[index]){
      this.state.cubeSounds[index].stop()
    }
  }
  
  getRandom(arr, n) {
    var result = new Array(n),
      len = arr.length,
      taken = new Array(len);
    if (n > len){
      // throw new RangeError("getRandom: more elements taken than available");
      return []
    }
    while (n--) {
      var x = Math.floor(Math.random() * len);
      result[n] = arr[x in taken ? taken[x] : x];
      taken[x] = --len in taken ? taken[len] : len;
    }
    return result;
  }

  render(){

    let alt_link_logo;
    if(this.state.category == MUSIC){
      alt_link_logo = (
        <LinkBox alt_logo_url={ '/bandcamp-logo.png' } name="bandcamp" onClick={ () => this.chooseCat(CUSTOM, 'https://foglabs.bandcamp.com') } />
      )
    } else if(this.state.category == VIDEO){
      alt_link_logo = (
        <LinkBox alt_logo_url={ '/youtube-logo.png' } name="youtube" onClick={ () => this.chooseCat(CUSTOM, 'https://youtube.com/foglaboratories') } />
      )
    } else if(this.state.category == DEV){
      alt_link_logo = (
        <LinkBox alt_logo_url={ '/github-logo.png' } name="github" onClick={ () => this.chooseCat(CUSTOM, 'https://github.com/foglabs') } />
      )
    }

    let headerMainClasses
    let cubes

    if(this.state.category == CURATE){
      headerMainClasses = 'header-main-hide'

      let boxes = this.state.showcaseItems.slice(0,1)
      // let players = []
      // let player

      cubes = (
        <CubeDisplay
          handleCubeClick={ this.handleCubeClick }
          playSound={ this.playSound }
          stopSound={ this.stopSound }
          stopSounds={ this.stopSounds }
          cubes={ boxes } 
          backButton={ () => this.setState({category: 0} ) }
        />
      )
    }

       
// <LinkBox name="Bowl" onClick={ () => this.chooseCat(CUSTOM, "http://3.221.45.87/") } />

// <LinkBox logo_url="https://fogtower.s3.amazonaws.com/Music/electro-foglabs2-miniscule.jpg" onClick={ () => this.chooseCat(CUSTOM, "/electron") } />

            
    let showcase, clickATile
    if((this.state.bigHighlightItem || this.state.showcaseItems.length > 0) && this.state.category != TIMELINE && !this.state.showPleasant){
      showcase = (
        <Showcase 
          bigHighlightItem={ this.state.bigHighlightItem } 
          highlight={ this.highlightShowcaseItem } 
          items={ this.state.showcaseItems } 
          highlightIndex={ this.state.highlightIndex } 
          handleShowcaseClick={ this.handleShowcaseClick } 
          handleShowcaseVideoClick={ this.handleShowcaseVideoClick } 
          showcaseActiveVideo={ this.state.showcaseClass }
        />
      )

      clickATile = <div className="lora" id="title-message">Click A Tile</div>
    }

    let timeline
    let threeDLink
    let bigShowcaseItem
    if(this.state.category == TIMELINE || this.state.sceneEnabled == true ){
      timeline = (
        <div>
          <div className="timeline-title lora">
            ⧖
          </div>
          <Timeline handleSceneToggle={ this.props.handleSceneToggle } />
        </div>
      )

      // threeDLink = (
      //   <LinkBox bigname="３Ｄ" smallname="3D"  onClick={ () => { this.props.start3d() } } />
      // )
    }

    let pleasant
    if(this.state.showcaseItems.length > 0 && this.state.category != TIMELINE && this.state.showPleasant){
      pleasant = (
        <Pleasant categoryName={ this.categoryName } category={ this.state.category } items={ this.state.showcaseItems } />
      )
    }


    // <LinkBox highlight={ this.state.category == CURATE } bigname="■" smallname="Cube" onClick={ () => this.chooseCat(CURATE) } />

    return (
      <div id="header" className="header-container">
        <div className={ headerMainClasses }>
          <div className="ani-block-container">
            { this.state.aniblocks }
            { this.showSecrets() }
          </div>

          <div className="linkbox-container center">
            <div className="linkbox-secret-container">
              <LinkBox secret={true} bigname="Secret" smallname="Secret" onClick={ () => this.chooseCat(SECRET) } />
            </div>
            <LinkBox fog_logo={true} bigname="" smallname="Fog Labs" onClick={ () => this.chooseCat(CUSTOM, '/') } />

            <LinkBox highlight={ this.state.category == MUSIC  } alt_link_url="https://foglabs.bandcamp.com" alt_link_text="Bandcamp" bigname="♬" smallname="Music" onClick={ () => this.chooseCat(MUSIC) } />
            <LinkBox highlight={ this.state.category == VIDEO  } alt_link_url="https://youtube.com/foglaboratories" alt_link_text="Youtube" bigname="☼" smallname="Video" onClick={ () => this.chooseCat(VIDEO) } />
            <LinkBox highlight={ this.state.category == DEV  } alt_link_url="https://github.com/foglabs" alt_link_text="Github" bigname="{}" smallname="Code" onClick={ () => this.chooseCat(DEV) } />
                        
            <LinkBox bigname="Sh" smallname="ape Eater" onClick={ () => this.chooseCat(CUSTOM, "https://sex.foglabs.in") } />

            <LinkBox highlight={ this.state.category == TIMELINE } bigname="⧖" smallname="年表" onClick={ () => this.chooseCat(TIMELINE)} />
            
            { threeDLink }
            
            { alt_link_logo }
          </div>

          { pleasant }

          { bigShowcaseItem }

          { showcase }
        </div>

        { timeline }

        { cubes }
      </div>
    )
  }

}


function Secret(props){
  let classes = 'secret linkbox ani-block-animation' + props.animation_num + '-with-height'
  return (
    <div className={ classes }>
      { props.title }
      <img className="img" src={ props.img } />
    </div>
  );
}

function TimeClock(props){
  // light if it aint been long
  let tcClasses = props.lightYear ? "timeclock light lora" : "timeclock lora"
  return (
    <div className={ tcClasses }>
      Year { props.year }
    </div>
  )
}

class Timeline extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      currentWorks: {},
      currentCharacters: Array(NUM_CHARS).fill(null),
      // currently searching
      time_start: 0,
      time_end: 0,
      // max time albume end
      totalTime: 0,

      // workkey of bigviewed
      bigView: null,
      showDesc: true,
    }

    this.setBigView=this.setBigView.bind(this);

    // make 'this' be timeline in scrubber etc 
    this.changeTime=this.changeTime.bind(this);
    this.getWorks=this.getWorks.bind(this);
    this.resetTimeClock=this.resetTimeClock.bind(this);
    // this.showWorks=this.showWorks.bind(this);
    // this.setBigView=this.setBigView.bind(this);
    // this.nextBigView=this.nextBigView.bind(this);
    // this.prevBigView=this.prevBigView.bind(this);
    // this.toggleShowDesc=this.toggleShowDesc.bind(this);
  }

  componentWillMount(){
    var albums = Object.values(data).filter((work) => work.is_album === 1).map((work) => work.time_end)
    var max_time = Math.max( ...albums )
    this.setState({
      time_start: Math.floor( Math.random() * max_time ),
      totalTime: max_time
    }, () => {
      // now get my initial works
      this.getWorks(this.state.time_start, this.state.totalTime)
    })


    // .sort(function(a, b) {
    //     return a.time_end - b.time_end
    // })

    
    // // get the maximum time for that ass
    // fetch(HOST + '/maxtime').then(res => res.json()).then(
    //   (result) => {
    //     let max_time = parseInt(result.data);
    //     this.setState({
    //       time_start: Math.floor( Math.random() * max_time ),
    //       totalTime: max_time
    //     }, () => {
    //       // now get my initial works
    //       this.getWorks(this.state.time_start, this.state.totalTime)
    //     })
    //    },

    //   (error) => {
    //     console.log('hey fuckface', error )
    //   }
    // )
  }

  getWorks(time_start=0, time_end){
    
    var worksHash = Object.values(data).filter((work) => work.time_start >= time_start && work.time_end <= time_end)  


    var albums = Object.values(data).filter((work) => work.is_album === 1).map((work) => work.time_end)
    var max_time = Math.max( ...albums )




    this.setState({
      currentWorks: worksHash,
      // set so that the slider only shows relevant time range
      time_start: time_start,
      // only one handle now, so end is always maxtime
      time_end: max_time
    }, function(){ 
      // callback from setstate
      // if(workKeys.length > 0){
      //   this.getCharacters(worksHash)
      // }

      // this.reconcileWorks()
    })



    // var uri = HOST + "/works?time_start=" + time_start + "&time_end=" + time_end

    // // hit the uri, then do stuff with it
    // fetch(uri).then(res => res.json()).then(
    //   (worksHash) => {

    //     let workKeys = Object.keys(worksHash)
    //     if(workKeys.length > 0){

    //       let last_album_end = 0
    //       workKeys.forEach((wk) => { 
    //         if(worksHash[wk].time_end > last_album_end){
    //           last_album_end = worksHash[wk].time_end
    //         }
    //       })

    //       // change the works, set the range for display, and then callback to draw them
    //       this.setState({
    //         currentWorks: worksHash,
    //         // set so that the slider only shows relevant time range
    //         time_start: time_start,
    //         // only one handle now, so end is always maxtime
    //         time_end: last_album_end
    //       }, function(){ 
    //         // callback from setstate
    //         // if(workKeys.length > 0){
    //         //   this.getCharacters(worksHash)
    //         // }

    //         this.reconcileWorks()
    //       })
    //     }
    //   },

    //   (error) => {
    //     console.log(error)
    //     this.setState({
    //       currentWorks: {}
    //     })
    //   }
    // )
  }

  // timeline 3d
  addWorkToSceneTracker(workId, workTitle, timeStart, timeEnd, url, imgUrl){
    let newId = "work3d-" + workId

    let newWork = document.createElement("div")
    newWork.setAttribute("workId", workId)

    newWork.id = newId
    newWork.innerHTML = workTitle

    newWork.setAttribute( 'timeStart', timeStart )
    newWork.setAttribute( 'timeEnd', timeEnd )
    newWork.setAttribute( 'url', url )
    newWork.setAttribute( 'imgUrl', imgUrl )
    document.getElementById("scene-tracker").appendChild( newWork )
  }

  removeWorkFromSceneTracker(workId){
    // let id = "work3d-" + workId
    let work = document.getElementById("work3d-" + workId)
    if(work){
      work.remove()
    }
  }

  reconcileWorks(){
    let workKeys = Object.keys(this.state.currentWorks)
    let thisWork
    console.log( 'duh!' )
    workKeys.forEach((workKey) => {
      thisWork = this.state.currentWorks[workKey]
      if(!document.getElementById( "work3d-" + workKey)){
        // work we have is not in the tracker, add it
        this.addWorkToSceneTracker(workKey, thisWork.title, thisWork.time_start, thisWork.time_end, thisWork.link, thisWork.img)
      }
    })

    console.log( 'truth!' )
    let trackedWorks = [...document.getElementById("scene-tracker").children]
    trackedWorks.forEach((work3d) => {

      if( !workKeys.includes( work3d.id ) ){
        // if tracker contains a work that is no longer in workKeys, kill it
        this.removeWorkFromSceneTracker(work3d.id)
      }
    })
  }

  setBigView(workId) {
    if(!this.props.swiping){
  
      var lastbigview = this.state.bigView
      if(workId === null || lastbigview !== workId){
        this.setState({bigView: workId})

        if(lastbigview == null){
          document.documentElement.requestFullscreen()
        }

        if(this.props.handleSceneToggle){
          // if this is Timeline, we got hook back to top level scene state
          this.props.handleSceneToggle(workId === null)
        }

      }

      if(workId == null){
        document.exitFullscreen();
      }

    }
  }
  
  getCharIds(works){
    // flatten them shits
    var charids = [].concat.apply([], works.map((work) => work.character_ids ) )
    // aint this some shit!
    return Array.from(new Set(charids));
  }

  getCharacters(works){
    var char_ids = this.getCharIds(works);
    var uri = HOST + "/characters?";
    uri += char_ids.map((id)  => ("ids[]=" + id + "&")).join('');

    // hit the uri, then do stuff with it
    fetch(uri).then(res => res.json()).then(
      (result) => {

        this.setState({
          currentCharacters: result,
        });
      },

      (error) => {
        console.log(error)
        // nevermind!
        // this.setState({
        //   currentCharacters: ""
        // });
      }
    );
  }

  resetTimeClock(){
    if(!this.state.lightYear){
      this.setState({lightYear: true}, () => {
        // first show the clock
        
        const timer = setTimeout(() => {

          // tell the clock to go away after 3s
          this.setState({lightYear: false})

        }, 3000)
        return () => clearTimeout(timer)

      })  
    }
  }

  changeTime(timeStart, totalTime){
    // sliiiide on down mama
    this.resetTimeClock()
    // send off to query
    console.log( 'dfuh', timeStart, totalTime )
    this.getWorks(timeStart, totalTime)
  }

  render() {
    let timeSelector



                          // <input id="the-time" type="number" onChange={ (e) => { this.changeTime(e) } } defaultValue={ this.state.time_start }  / >
                          // <input defaultValue={ this.state.time_start } onChange={ (e) => { this.changeTime(e.target.value, this.state.totalTime) } } min={ 0 } max={ this.state.totalTime } type="range" />


    if(this.state.totalTime > 0){

      timeSelector = (
                    <div>
                      <TimeClock
                        year={ this.state.time_start } 
                        lightYear={ this.state.lightYear }
                      />


                      <div className="slider-container">
                        <TimeRange totalTime={ this.state.totalTime } />
                        <div className="range-container" style={{ marginLeft: Math.floor( this.state.time_start/this.state.totalTime * 100 ).toString() + "%" }}>

                          <span className="lora range-val">{ this.state.time_start }</span>

                        </div>
                      </div>

                    </div>
      )
    }
        
    return (
      <div>
        <div className={ this.state.bigView !== null ? "timeline-shade" : "" }></div>

        <span id="timeline-button-container">
          <button className="timeline-button" onClick={ () => { this.changeTime(this.state.time_start-10, this.state.totalTime) } } >past</button>
          <button className="timeline-button" onClick={ () => { this.changeTime(this.state.time_start+10, this.state.totalTime) } } >future</button>  
        </span>
        
        { timeSelector }
        <Works bigView={ this.state.bigView } handleSceneToggle={ this.props.handleSceneToggle } works={ this.state.currentWorks } characters={ this.state.currentCharacters } setBigView={ this.setBigView } />
      </div>
    );
  }
}

function TimeRange(props){
  let range_segments = [];
  for(var i=0; i<(props.totalTime/10); i++){
    range_segments.push(<TimeRangeSegment time={ i*10 } totalTime={ props.totalTime } />)
  }
  return (
    <div className="time-range">
      {range_segments}
    </div>
  );
}

function TimeRangeSegment(props){
  return (
    <div className="time-range-segment center" style={{ width: (props.totalTime/100).toString() + "%" }} >
      { props.time }
    </div>
  );
}

class Works extends React.Component {
  constructor(props){
    super(props)
    this.state = {
      // bigView: null,
      showDesc: true,
      swiping: false,

      xDown: null,
      yDown: null,
      xDownInitial: null,
      yDownInitial: null,
    }

    // this.setBigView=this.setBigView.bind(this);
    this.nextBigView=this.nextBigView.bind(this);
    this.prevBigView=this.prevBigView.bind(this);
    this.toggleShowDesc=this.toggleShowDesc.bind(this);
    
    // this.handleTouchStart=this.handleTouchStart.bind(this);
    // this.handleTouchMove=this.handleTouchMove.bind(this);
    // this.handleTouchEnd=this.handleTouchEnd.bind(this);

  }

  // FOR MY KEEEEYSS
  componentDidMount(){
    document.addEventListener("keydown", this.bigViewKeys, false)
    // document.addEventListener("touchstart", this.handleTouchStart, {passive: false})
    // document.addEventListener("touchmove", this.handleTouchMove, false)
    // document.addEventListener("touchend", this.handleTouchEnd, false)
  }

  componentWillUnmount(){
    document.removeEventListener("keydown", this.bigViewKeys, false)
    // document.removeEventListener("touchstart", this.handleTouchStart, {passive: false})
    // document.removeEventListener("touchmove", this.handleTouchMove, false)
    // document.removeEventListener("touchend", this.handleTouchEnd, false)
  }

  // handleTouchStart(evt) {
  //   // console.log( 'touchstart' )
  //   evt.preventDefault()

  //   let touchy = evt.touches
  //   // console.log( 'got touches', touchy )
  //   const firstTouch = touchy[0]
  //   let xDown = firstTouch.clientX
  //   let yDown = firstTouch.clientY

  //   let states = {xDown: xDown, yDown: yDown, swiping: false}
  //   // these will get nulled in touchend -> they are first touchdown coordinates
  //   if(!this.state.xDownInitial){
  //     states["xDownInitial"] = xDown
  //   }
  //   if(!this.state.yDownInitial){
  //     // lastY so we can use for scrolling
  //     states["yDownInitial"] = yDown
  //   }
  //   this.setState(states)
  // }

  // handleTouchMove(evt) {
  //   // console.log( 'touchmove' )

  //   if ( this.state.xDown && this.state.yDown ) {

  //     // aha
  //     var xUp = evt.touches[0].clientX
  //     var yUp = evt.touches[0].clientY
  //     let dir = this.swipeDirection(this.state.xDown, this.state.yDown, xUp, yUp)
  //     if(dir == RIGHT){
  //       this.nextBigView()
  //     } else if(dir == LEFT){
  //       this.prevBigView()
  //     }

  //     /* reset values */
  //     this.setState({xDown: null, yDown: null, swiping: true})
  //   }
  // }

  // swipeDirection(oldx, oldy, newx, newy){
  //   // LEFT UP RIGHT DOWN 0123
  //   var xDiff = this.state.xDownInitial - newx
  //   var yDiff = this.state.yDownInitial - newy

  //   if ( Math.abs( xDiff ) > Math.abs( yDiff ) ) {/*most significant*/
  //     if ( xDiff > 0 ) {
  //       /* left to rght swipe */ 
  //       return RIGHT

  //     } else {
  //       /* right to elft swipe */
  //       return LEFT
  //     }                       
  //   } else {
  //     if ( yDiff > 0 ) {
  //       /* up swipe */ 
  //       // console.log( "UpArrow fire" )
  //       // fireKey("UpArrow")
  //       return UP
  //     } else { 
  //       /* down swipe */
  //       // console.log( "DownArrow fire" )
  //       // fireKey("DownArrow")
  //       return DOWN
  //     }                                            
  //   }
  // }

  handleTouchEnd(evt){
    // console.log( 'touchend' )
    var x = evt.changedTouches[0].clientX
    var y = evt.changedTouches[0].clientY

    if(this.state.swiping){
      // console.log( 'i swiping' )
      evt.preventDefault()
      // scroll
      let dir = this.swipeDirection(this.state.xDownInitial, this.state.yDownInitial, x, y)
      // get diff, we swipin
      let xd, yd
      xd = this.state.xDownInitial - x
      yd = this.state.yDownInitial - y

      if(dir == DOWN){
        // document.scrollTop  ?
        // console.log( 'i really should be scrolling down' )
        window.scrollBy({left: 0, top: -Math.pow(yd, 2)/300, behavior: 'smooth'})
      } else if(dir == UP){ 
        // console.log( 'i really should be scrolling up' )
        window.scrollBy({left: 0, top: Math.pow(yd, 2)/300, behavior: 'smooth'})
      }
    } else {
      // console.log( 'not `swiping`' )
      // like wow!
      document.elementFromPoint(x,y).click()  
    }

    this.setState({xDownInitial: null, yDownInitial: null})
  }

  // this stupid syntax is so state is accessible inside this.nextBigView() etc below
  // might work with bind(this) instead
  bigViewKeys = (event) => {
    if(this.props.bigView !== null && (event.key == "Escape" || event.key == "ArrowLeft" || event.key == "ArrowRight") ){

      if(event.key == "ArrowRight"){
        // console.log("right key " + this.state.bigView)
        // this.setBigView(this.state.bigView + 1);
        this.nextBigView()
      } else if(event.key == "ArrowLeft"){
        // console.log("left key " + this.state.bigView)

        this.prevBigView();
      } else if(event.key == "Escape") {
        this.props.setBigView(null)
      }
    }
  }

  nextBigView(){
    let workKeys = Object.keys(this.props.works)
    let bigViewIndex = workKeys.indexOf(this.props.bigView)
   if(bigViewIndex < ( workKeys.length-1) ){
     this.props.setBigView( workKeys[bigViewIndex + 1] );
   } 
  }

  prevBigView(){
    let workKeys = Object.keys(this.props.works)
    let bigViewIndex = workKeys.indexOf(this.props.bigView)
    if(bigViewIndex > 0){
      this.props.setBigView( workKeys[bigViewIndex - 1] );
    }
  }

  showCharacters(chars){
    return chars.map((char, i) => char ? <Character key={i} name={char.name} /> : "" )
  }

  toggleShowDesc(showDesc) {
    // toggle whether desc is shown in 
    // console.lo g("toggle it " + this.state.showDesc)
    this.setState({showDesc: !showDesc});
  }

  render(){
    var works = this.props.works || {};
    var worksKeys = Object.keys(works)
    var chars = this.props.characters || [];
    return worksKeys.map((workId, index) => {
      let work = works[ workId ]

      if(work){
        return (
          <Work key={ index }
                workId={ workId }
                bigView={ this.props.bigView }
                setBigView={ this.props.setBigView }
                nextBigView={ this.nextBigView }
                prevBigView={ this.prevBigView }

                showDesc={ this.state.showDesc }
                toggleShowDesc={ this.toggleShowDesc }
                title={work.title}

                // works call it desc, boxes call this body
                desc={work.desc || work.body}
                img={work.img}
                link={work.link}
                characters={this.showCharacters(chars)}
          />
        )
      } else {
        return ""
      }
    })
  }
}


class Work extends React.Component {
  constructor(props){
    super(props)
    this.showBigView=this.showBigView.bind(this);
  }

  imgSrc(){
    return this.props.img.replace(/https:\/\/s3.amazonaws.com\/fogtower\/(.*)\/(.*).jpg/g, 'https://s3.amazonaws.com/fogtower/$1/thumbs/$2-thumb.jpg');

    
    if(this.props.bigView == this.props.workId){
      return this.props.img;
    } else {
      // console.log("I did it ")
      // let filename = this.props.img.replace(/^.*[\\\/]/, '')
      // let filenamenoext = filename.replace(/\.[^/.]+$/, "")
      // let fullpath = this.props.img.substring(0, this.props.img.lastIndexOf("/"));
      // return this.props.img.replace(/https:\/\/s3.amazonaws.com\/fogtower\/(.*).jpg/g, 'https://s3.amazonaws.com/fogtower/thumbs/$1-thumb.jpg');
      return this.props.img.replace(/https:\/\/s3.amazonaws.com\/fogtower\/(.*)\/(.*).jpg/g, 'https://s3.amazonaws.com/fogtower/$1/thumbs/$2-thumb.jpg');
    }
  }

  render(){

    let classes = this.props.bigView == this.props.workId ? 'work big-view no-hover' : 'work'
    // hide desc only when in bigview

    let desc_class
    let descback_class
    let toggle_text
    let container_classes = 'desc-container'
    let title_classes
    if(this.props.bigView !== null && !this.props.showDesc){
      container_classes = 'desc-container desc-container-hide-desc'
      desc_class = 'hide-desc desc'
      descback_class = 'hide-desc'
      title_classes = 'title show-title'
      toggle_text = 'Show Text'
    } else {
      desc_class = 'show-desc desc'
      descback_class = 'desc-back'
      toggle_text = 'Hide Text'
      title_classes = 'title'
    }

    return (
      <div id={ this.props.workId } onClick={ this.showBigView } onKeyPress={ () => this.props.bigViewKeys( this.props.workId ) } className={ classes } >

        <div className="fullscreen-button">Click For Full Screen</div>

        <a className={ title_classes } href={ this.props.link }>{ this.props.title }</a>

        <img alt={this.props.title} className="img" src={ this.imgSrc() } />

        <div className={ container_classes }>
          <div className={ descback_class }></div>

          <div className="buttons-container">
            <div onClick={ () => this.props.toggleShowDesc(this.props.showDesc) } className="hide">{ toggle_text }</div>
            <div onClick={() => this.props.setBigView(null) }  className="close">Close</div>
            <div id="before" onClick={() => this.props.prevBigView() }  className="before">←</div>
            <div id="after" onClick={() => this.props.nextBigView() }  className="after">→</div> 
          </div>

          <div className={ desc_class }>
            { this.props.desc }
          </div>
        </div>

        <div className="character-container">
          { this.props.characters }
        </div>

        <div className="time-start">
          { this.props.time_start }
        </div>

      </div>
    );  
  }

  showBigView(){
    this.props.setBigView(this.props.workId)
  }

}

function Character(props){
  return (
    <div className="character">
      {props.name}
    </div>
  )
}

