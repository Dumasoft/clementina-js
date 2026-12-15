import {GlobalElement} from '../global.element'
import {IOptionsMenu} from '../../interfaces/i.options.menu'
import {MethodsHttp} from '../../enums/http/methods.http'
import {HttpRequest} from '../../enums/http/http.request'
import {TypeEvent} from '../../enums/events/type.event'
import {Modal} from '../modal/modal'
import {IOptionsModal} from '../../interfaces/i.options.modal'
import {SIMPLE_MODAL, SIMPLE_MODAL_FOOTER} from "../../constants/mocks/mock.modal";

export class AccountAdmin extends GlobalElement {
    constructor(options: IOptionsMenu | null, document: Document) {
        super(options, document)

        this.add_friend()
    }

    add_friend() {
        const form_request_friend = document.getElementById('form-request_friend')

        if (form_request_friend) {
            form_request_friend.addEventListener(TypeEvent.SUBMIT, (event: Event) => {
                event.preventDefault()
                const id_user= document.getElementById('id_user') as HTMLInputElement
                const id_friend = document.getElementById('id_friend') as HTMLInputElement
                let method = form_request_friend.getAttribute('method') as MethodsHttp
                method = method ? method : MethodsHttp.POST
                const url = form_request_friend.getAttribute('data-url')

                if (id_user && id_friend) {
                    const data = new FormData()
                    data.append('user_id', id_user.value)
                    data.append('friend_id', id_friend.value)
                    const request: HttpRequest = new HttpRequest(method, url)
                    request.prepare_content(data)
                    this.loading_friends(true)

                    form_request_friend.hidden = true

                    request.call()
                        .then((data: any) => {
                            const options: IOptionsModal = {
                                title: 'Solicitud enviada',
                                message: 'La solicitud se ha enviado correctamente, espera a que el usuario acepte tu solicitud.',
                                mock_modal: SIMPLE_MODAL,
                                mock_footer: SIMPLE_MODAL_FOOTER,
                                footer: true
                            }
                            const modal = new Modal(options, document)
                            modal.create()
                            modal.accept((event: Event) => {
                                window.location.reload()
                            })
                            modal.cancel()
                        })
                        .catch((error: any) => {
                            const options: IOptionsModal = {
                                title: 'Error al enviar la solicitud',
                                message: 'Error al enviar la solicitud, ponte en contacto con soporte.',
                                mock_modal: SIMPLE_MODAL,
                                mock_footer: SIMPLE_MODAL_FOOTER,
                                footer: true
                            }
                            const modal = new Modal(options, document)
                            modal.create()
                            modal.accept((event: Event) => {})
                            modal.cancel()
                            form_request_friend.hidden = false
                            this.loading_friends(false)
                        })
                }
            })
        }
    }

    loading_friends(show: boolean) {
        const loading = this.getDocument().getElementById('loading-friends')
        const spinner = '<i class="fa-duotone fa-spinner fa-spin-pulse fa-spinner-duma"></i>'
        if (loading) {
            loading.innerHTML = (show) ? spinner : ''
        }
    }
}
