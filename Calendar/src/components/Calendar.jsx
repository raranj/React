import Event from './Event'

const Calendar = () => {
    return (
        <div className="Calendar">
            <table>
                <thead>
                    <tr>
                        <th></th>
                        <th>Sunday</th>
                        <th>Monday</th>
                        <th>Tuesday</th>
                        <th>Wednesday</th>
                        <th>Thursday</th>
                        <th>Friday</th>
                        <th>Saturday</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td className="time">8 am</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td className="time">9 am</td>
                        <td></td>
                        <Event event='Badminton Class' color='light-orange' location='ARC'/>
                        <td></td>
                        <Event event='Badminton Class' color='light-orange' location='ARC'/>
                        <td></td>
                        <td></td>
                        <Event event='Host Office Hours' color='illini-orange' location='Siebel'/>
                    </tr>
                    <tr>
                        <td className="time">10 am</td>
                        <td></td>
                        <Event event='System Lecture' color='light-blue' location='CIF'/>
                        <td></td>
                        <Event event='System Lecture' color='light-blue' location='CIF'/> 
                        <td></td>                      
                        <Event event='System Lecture' color='light-blue' location='CIF'/>
                        <td></td>
                    </tr>
                    <tr>
                        <td className="time">11 am</td>
                        <Event event='Brunch w Friends' color='illini-blue' location='Caffe Bene'/>
                        <td></td>
                        <Event event='Ethics Lecture' color='light-orange' location='Gregory Hall'/>
                        <td></td>
                        <Event event='Ethics Lecture' color='light-orange' location='Gregory Hall'/>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td className="time">12 pm</td>
                        <td></td>
                        <Event event='Host Office Hours' color='illini-orange' location='Siebel'/>
                        <Event event='ML Lecture' color='light-blue' location='CIF'/>
                        <Event event='Career Fair' color='illini-orange' location='State Farm Center'/>
                        <Event event='ML Lecture' color='light-blue' location='CIF'/>
                        <td></td>
                        <Event event='Jam Session' color='illini-blue' location='Illini Union'/>
                    </tr>
                    <tr>
                        <td className="time">1 pm</td>
                        <td></td>
                        <Event event='Networking Hour' color='illini-blue' location='Siebel'/>
                        <Event event='TA Lecture' color='illini-orange' location='CIF'/>
                        <Event event='Career Fair' color='illini-blue' location='State Farm Center'/>
                        <Event event='TA Lecture' color='illini-orange' location='CIF'/>
                        <Event event='Club Meeting' color='illini-blue' location='Siebel'/>
                        <td></td>
                    </tr>
                    <tr>
                        <td className="time">2 pm</td>
                        <td></td>
                        <td></td>
                        <Event event='Stat Lecture' color='light-blue' location='Online'/>
                        <td></td>
                        <Event event='Stat Lecture' color='light-blue' location='Online'/>
                        <Event event='Research Meeting' color='illini-orange' location='Siebel'/>
                        <td></td>
                    </tr>
                    <tr>
                        <td className="time">3 pm</td>
                        <Event event='Club Meeting' color='illini-blue' location='Siebel'/>
                        <Event event='ICPC Class' color='light-orange' location='Everitt Lab'/>
                        <td></td>
                        <Event event='ICPC Class' color='light-orange' location='Everitt Lab'/>
                        <td></td>
                        <Event event='ICPC Class' color='light-orange' location='Everitt Lab'/>
                        <td></td>
                    </tr>
                    <tr>
                        <td className="time">4 pm</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <Event event='Volunteer Shift' color='illini-blue' location='Siebel'/>
                    </tr>
                    <tr>
                        <td className="time">5 pm</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <Event event='TA Staff Meeting' color='illini-blue' location='Siebel'/>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                </tbody> 
            </table>
        </div>
    );
};


export default Calendar;